const Platform = require('../models/Platform');

const getPlatforms = async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { userId: req.user._id };
    const platforms = await Platform.find(filter)
      .populate('userId', 'name email avatar bio role')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: platforms.length,
      data: platforms,
    });
  } catch (error) {
    console.error('Get Platforms Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve social media platforms',
    });
  }
};

const addPlatform = async (req, res) => {
  try {
    const { platformName, username, profileUrl } = req.body;

    if (!platformName || !username) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both platform name and username',
      });
    }

    const existing = await Platform.findOne({
      userId: req.user._id,
      platformName,
      username: username.trim(),
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: `Account "${username}" is already connected for ${platformName}`,
      });
    }

    let baseFollowers = 5000;
    if (platformName === 'YouTube') baseFollowers = 15000;
    if (platformName === 'Instagram') baseFollowers = 12000;
    if (platformName === 'LinkedIn') baseFollowers = 4000;
    if (platformName === 'Facebook') baseFollowers = 8000;
    if (platformName === 'Twitter') baseFollowers = 6000;

    const randomAddition = Math.floor(Math.random() * 8000);
    const followersCount = baseFollowers + randomAddition;

    const newPlatform = await Platform.create({
      userId: req.user._id,
      platformName,
      username: username.trim(),
      connectionStatus: 'Connected',
      followersCount,
      profileUrl: profileUrl || '',
    });

    return res.status(201).json({
      success: true,
      message: `${platformName} account connected successfully!`,
      data: newPlatform,
    });
  } catch (error) {
    console.error('Add Platform Error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to connect platform',
    });
  }
};

const deletePlatform = async (req, res) => {
  try {
    const platform = await Platform.findById(req.params.id);

    if (!platform) {
      return res.status(404).json({
        success: false,
        message: 'Platform connection not found',
      });
    }

    if (platform.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to disconnect this account',
      });
    }

    await platform.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Platform disconnected successfully',
      id: req.params.id,
    });
  } catch (error) {
    console.error('Delete Platform Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to disconnect platform',
    });
  }
};

module.exports = {
  getPlatforms,
  addPlatform,
  deletePlatform,
};
