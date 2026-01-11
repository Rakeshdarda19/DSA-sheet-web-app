import mongoose from 'mongoose';

const subtopicSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  leetcodeLink: {
    type: String,
    default: ''
  },
  codeforcesLink: {
    type: String,
    default: ''
  },
  youtubeLink: {
    type: String,
    default: ''
  },
  articleLink: {
    type: String,
    default: ''
  },
  level: {
    type: String,
    enum: ['EASY', 'MEDIUM', 'HARD'],
    required: true
  }
}, { _id: true });

const topicSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    default: ''
  },
  subtopics: [subtopicSchema]
}, {
  timestamps: true
});

export default mongoose.model('Topic', topicSchema);
