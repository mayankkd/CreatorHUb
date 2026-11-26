const User = require('../models/User');
const Post = require('../models/Post');
const Platform = require('../models/Platform');

const getCreators = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access restricted to administrators only',
      });
    }

    const creators = await User.find({ role: 'creator' }).select('-password').sort({ createdAt: -1 });

    const creatorsWithStats = await Promise.all(
      creators.map(async (creator) => {
        const posts = await Post.find({ userId: creator._id });
        const platforms = await Platform.find({ userId: creator._id });

        const publishedCount = posts.filter((p) => p.status === 'Published').length;
        const scheduledCount = posts.filter((p) => p.status === 'Scheduled').length;
        const draftCount = posts.filter((p) => p.status === 'Draft').length;

        const totalEngagement = posts.reduce(
          (sum, p) => sum + (p.likes || 0) + (p.comments || 0) + (p.shares || 0),
          0
        );

        return {
          _id: creator._id,
          name: creator.name,
          email: creator.email,
          bio: creator.bio,
          avatar: creator.avatar,
          createdAt: creator.createdAt,
          totalPosts: posts.length,
          publishedCount,
          scheduledCount,
          draftCount,
          totalEngagement,
          connectedPlatformsCount: platforms.length,
          platforms: platforms.map((pl) => ({
            name: pl.platformName,
            username: pl.username,
            followers: pl.followersCount,
          })),
        };
      })
    );

    return res.status(200).json({
      success: true,
      count: creatorsWithStats.length,
      data: creatorsWithStats,
    });
  } catch (error) {
    console.error('Get Creators Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve creators directory',
    });
  }
};

module.exports = {
  getCreators,
};
