import express from 'express';
import Topic from '../models/Topic.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get all topics
router.get('/', async (req, res) => {
  try {
    const topics = await Topic.find().sort({ name: 1 });
    res.json(topics);
  } catch (error) {
    console.error('Error fetching topics:', error);
    res.status(500).json({ message: 'Error fetching topics', error: error.message });
  }
});

// Get single topic by ID
router.get('/:id', async (req, res) => {
  try {
    const topic = await Topic.findById(req.params.id);
    if (!topic) {
      return res.status(404).json({ message: 'Topic not found' });
    }
    res.json(topic);
  } catch (error) {
    console.error('Error fetching topic:', error);
    res.status(500).json({ message: 'Error fetching topic', error: error.message });
  }
});

// Create topic (protected - for admin/seeding)
router.post('/', authenticate, async (req, res) => {
  try {
    const { name, description, subtopics } = req.body;
    const topic = new Topic({ name, description, subtopics });
    await topic.save();
    res.status(201).json(topic);
  } catch (error) {
    console.error('Error creating topic:', error);
    res.status(500).json({ message: 'Error creating topic', error: error.message });
  }
});

export default router;
