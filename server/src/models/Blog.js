import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  excerpt: String,
  content: {
    type: String,
    required: true
  },
  category: String,
  author: {
    type: String,
    default: 'Roua Bejaoui'
  },
  date: {
    type: Date,
    default: Date.now
  },
  updated: Date
});

export default mongoose.model('Blog', blogSchema);
