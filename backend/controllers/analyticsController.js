const Post = require('../models/Post');
const Platform = require('../models/Platform');
const User = require('../models/User');

const getAnalytics = async (req, res) => {
  try {
    const isAdmin = req.user.role === 'admin';

    const postFilter = isAdmin ? {} : { userId: req.user._id };
    const platformFilter = isAdmin ? {} : { userId: req.user._id };

    const [posts, platforms, totalCreatorsCount, creatorsList] = await Promise.all([
      Post.find(postFilter).populate('userId', 'name email avatar bio role'),
      Platform.find(platformFilter),
      User.countDocuments({ role: 'creator' }),
      isAdmin ? User.find({ role: 'creator' }).select('-password') : Promise.resolve([]),
    ]);

    const totalPosts = posts.length;
    const publishedPosts = posts.filter((p) => p.status === 'Published').length;
    const scheduledPosts = posts.filter((p) => p.status === 'Scheduled').length;
    const draftPosts = posts.filter((p) => p.status === 'Draft').length;

    let totalLikes = 0;
    let totalComments = 0;
    let totalShares = 0;

    posts.forEach((p) => {
      totalLikes += p.likes || 0;
      totalComments += p.comments || 0;
      totalShares += p.shares || 0;
    });

    const totalEngagement = totalLikes + totalComments + totalShares;

    const reachDenominator = publishedPosts > 0 ? publishedPosts * 1200 : 1;
    const engagementRate = publishedPosts > 0 
      ? Number(((totalEngagement / reachDenominator) * 100).toFixed(1)) 
      : 0;

    const platformNames = ['Instagram', 'YouTube', 'Facebook', 'LinkedIn', 'Twitter'];
    const platformBreakdown = platformNames.map((name) => {
      const platformPosts = posts.filter((p) => p.platform === name);
      const pLikes = platformPosts.reduce((acc, curr) => acc + (curr.likes || 0), 0);
      const pComments = platformPosts.reduce((acc, curr) => acc + (curr.comments || 0), 0);
      const pShares = platformPosts.reduce((acc, curr) => acc + (curr.shares || 0), 0);
      const connected = platforms.some((p) => p.platformName === name && p.connectionStatus === 'Connected');

      return {
        platform: name,
        postCount: platformPosts.length,
        likes: pLikes,
        comments: pComments,
        shares: pShares,
        engagement: pLikes + pComments + pShares,
        isConnected: connected,
      };
    });

    const contentTypes = ['Image', 'Video', 'Reel', 'Short', 'Carousel', 'Post'];
    const contentTypeStats = contentTypes.map((type) => {
      const typePosts = posts.filter((p) => p.contentType === type);
      const typeEngagement = typePosts.reduce(
        (sum, p) => sum + (p.likes || 0) + (p.comments || 0) + (p.shares || 0),
        0
      );
      return {
        type,
        count: typePosts.length,
        engagement: typeEngagement,
      };
    }).filter(t => t.count > 0);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonthIdx = new Date().getMonth();

    const monthlyTrend = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(currentMonthIdx - i);
      const mName = monthNames[d.getMonth()];

      const factor = (6 - i) * 1.15;
      const baseLikes = Math.round((totalLikes * 0.15 * factor) + (100 * (6 - i)));
      const baseComments = Math.round((totalComments * 0.15 * factor) + (25 * (6 - i)));
      const baseShares = Math.round((totalShares * 0.15 * factor) + (15 * (6 - i)));

      monthlyTrend.push({
        month: mName,
        likes: baseLikes,
        comments: baseComments,
        shares: baseShares,
        total: baseLikes + baseComments + baseShares,
      });
    }

    const creatorsDirectory = creatorsList.map((creator) => {
      const creatorPosts = posts.filter((p) => {
        const pUserId = p.userId?._id ? p.userId._id.toString() : p.userId?.toString();
        return pUserId === creator._id.toString();
      });
      const creatorEngagement = creatorPosts.reduce(
        (sum, p) => sum + (p.likes || 0) + (p.comments || 0) + (p.shares || 0),
        0
      );
      const creatorPlatforms = platforms.filter(
        (pl) => pl.userId?.toString() === creator._id.toString()
      );

      return {
        _id: creator._id,
        name: creator.name,
        email: creator.email,
        bio: creator.bio,
        createdAt: creator.createdAt,
        totalPosts: creatorPosts.length,
        publishedCount: creatorPosts.filter((p) => p.status === 'Published').length,
        scheduledCount: creatorPosts.filter((p) => p.status === 'Scheduled').length,
        draftCount: creatorPosts.filter((p) => p.status === 'Draft').length,
        totalEngagement: creatorEngagement,
        platformsCount: creatorPlatforms.length,
      };
    });

    return res.status(200).json({
      success: true,
      data: {
        summary: {
          totalPosts,
          publishedPosts,
          scheduledPosts,
          draftPosts,
          totalLikes,
          totalComments,
          totalShares,
          totalEngagement,
          engagementRate,
          connectedPlatformsCount: platforms.length,
          totalCreatorsCount,
          isAdmin,
        },
        platformBreakdown,
        contentTypeStats,
        monthlyTrend,
        creatorsDirectory,
        note: isAdmin
          ? 'Admin Monitoring Notice: Aggregated platform-wide metrics across all registered creators in MongoDB. Admins hold supervision and monitoring authority.'
          : 'Demo Analytics Notice: Post counts, statuses, and connected platforms are calculated in real-time from your MongoDB database. Engagement trends represent simulated analytical projections for academic demonstration.',
      },
    });
  } catch (error) {
    console.error('Analytics Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve analytics data',
    });
  }
};

module.exports = {
  getAnalytics,
};
