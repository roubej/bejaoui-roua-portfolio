import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['web', 'ml', 'bi', 'java', 'mobile'],
    required: true
  },
  description: String,
  technologies: [String],
  image: String,
  link: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Project', projectSchema);
