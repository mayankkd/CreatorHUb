const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please enter a post title'],
      trim: true,
    },
    caption: {
      type: String,
      required: [true, 'Please enter a caption or description'],
    },
    platform: {
      type: String,
      required: [true, 'Please select a social media platform'],
      enum: ['Instagram', 'YouTube', 'Facebook', 'LinkedIn', 'Twitter'],
      default: 'Instagram',
    },
    contentType: {
      type: String,
      required: [true, 'Please select content type'],
      enum: ['Image', 'Video', 'Reel', 'Short', 'Carousel', 'Post'],
      default: 'Image',
    },
    imageUrl: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      required: true,
      enum: ['Draft', 'Scheduled', 'Published'],
      default: 'Draft',
    },
    scheduledDate: {
      type: Date,
      default: null,
    },
    likes: {
      type: Number,
      default: 0,
    },
    comments: {
      type: Number,
      default: 0,
    },
    shares: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true, 
  }
);

module.exports = mongoose.model('Post', postSchema);
