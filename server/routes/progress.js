import express from 'express';
import Progress from '../models/Progress.js';
import Topic from '../models/Topic.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();


router.use(authenticate);


router.get('/', async (req, res) => {
  try {
    const progress = await Progress.find({ userId: req.user._id });
    res.json(progress);
  } catch (error) {
    console.error('Error fetching progress:', error);
    res.status(500).json({ message: 'Error fetching progress', error: error.message });
  }
});


router.post('/update', async (req, res) => {
  try {
    const { topicId, subtopicId, completed } = req.body;

    if (!topicId || !subtopicId || typeof completed !== 'boolean') {
      return res.status(400).json({ message: 'Please provide topicId, subtopicId, and completed status' });
    }


    const topic = await Topic.findById(topicId);
    if (!topic) {
      return res.status(404).json({ message: 'Topic not found' });
    }

    const subtopic = topic.subtopics.id(subtopicId);
    if (!subtopic) {
      return res.status(404).json({ message: 'Subtopic not found' });
    }


    const progress = await Progress.findOneAndUpdate(
      { userId: req.user._id, topicId, subtopicId },
      { completed },
      { new: true, upsert: true }
    );

    res.json({
      message: 'Progress updated successfully',
      progress
    });
  } catch (error) {
    console.error('Error updating progress:', error);
    res.status(500).json({ message: 'Error updating progress', error: error.message });
  }
});


router.get('/stats', async (req, res) => {
  try {
    const allProgress = await Progress.find({ userId: req.user._id });
    const allTopics = await Topic.find();


    const stats = {
      EASY: { total: 0, completed: 0 },
      MEDIUM: { total: 0, completed: 0 },
      HARD: { total: 0, completed: 0 }
    };


    const completedMap = new Map();
    allProgress.forEach(p => {
      if (p.completed) {
        const key = `${p.topicId.toString()}-${p.subtopicId.toString()}`;
        completedMap.set(key, true);
      }
    });

   
    allTopics.forEach(topic => {
      topic.subtopics.forEach(subtopic => {
        const level = subtopic.level;
        stats[level].total++;
        
        const key = `${topic._id.toString()}-${subtopic._id.toString()}`;
        if (completedMap.has(key)) {
          stats[level].completed++;
        }
      });
    });

    const result = {
      EASY: stats.EASY.total > 0 ? Math.round((stats.EASY.completed / stats.EASY.total) * 100) : 0,
      MEDIUM: stats.MEDIUM.total > 0 ? Math.round((stats.MEDIUM.completed / stats.MEDIUM.total) * 100) : 0,
      HARD: stats.HARD.total > 0 ? Math.round((stats.HARD.completed / stats.HARD.total) * 100) : 0,
      details: stats
    };

    res.json(result);
  } catch (error) {
    console.error('Error fetching progress stats:', error);
    res.status(500).json({ message: 'Error fetching progress stats', error: error.message });
  }
});


router.get('/topic/:topicId', async (req, res) => {
  try {
    const progress = await Progress.find({
      userId: req.user._id,
      topicId: req.params.topicId
    });

    // Create a map of subtopic IDs to their completion status
    const progressMap = {};
    progress.forEach(p => {
      const subtopicIdStr = p.subtopicId ? p.subtopicId.toString() : p.subtopicId;
      progressMap[subtopicIdStr] = p.completed;
    });

    res.json(progressMap);
  } catch (error) {
    console.error('Error fetching topic progress:', error);
    res.status(500).json({ message: 'Error fetching topic progress', error: error.message });
  }
});

export default router;
