const mongoose = require('mongoose');

const platformSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    platformName: {
      type: String,
      required: [true, 'Please select a platform name'],
      enum: ['Instagram', 'YouTube', 'Facebook', 'LinkedIn', 'Twitter'],
    },
    username: {
      type: String,
      required: [true, 'Please enter account username or channel handle'],
      trim: true,
    },
    connectionStatus: {
      type: String,
      enum: ['Connected', 'Disconnected', 'Pending'],
      default: 'Connected',
    },
    followersCount: {
      type: Number,
      default: 2500,
    },
    profileUrl: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Platform', platformSchema);
