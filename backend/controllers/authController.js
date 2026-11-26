const User = require('../models/User');
const Post = require('../models/Post');
const Platform = require('../models/Platform');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'creatorhub_mca_secret_key_2026', {
    expiresIn: '7d',
  });
};

const registerUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields (Name, Email, Password)',
      });
    }

    if (confirmPassword && password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Passwords do not match',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists',
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const assignedRole = role === 'admin' ? 'admin' : 'creator';

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: assignedRole,
    });

    if (assignedRole === 'creator') {
      try {

        await Platform.create([
          {
            userId: user._id,
            platformName: 'Instagram',
            username: `@${name.toLowerCase().replace(/\s+/g, '_')}_official`,
            connectionStatus: 'Connected',
            followersCount: 14200,
          },
          {
            userId: user._id,
            platformName: 'YouTube',
            username: `${name} Tech & Vlogs`,
            connectionStatus: 'Connected',
            followersCount: 28500,
          },
          {
            userId: user._id,
            platformName: 'LinkedIn',
            username: `${name.replace(/\s+/g, '')}`,
            connectionStatus: 'Connected',
            followersCount: 5200,
          },
        ]);

        const now = new Date();
        const scheduledDate1 = new Date();
        scheduledDate1.setDate(now.getDate() + 2);
        const scheduledDate2 = new Date();
        scheduledDate2.setDate(now.getDate() + 5);

        await Post.create([
          {
            userId: user._id,
            title: 'Top 5 Productivity Apps for Creators in 2026',
            caption: 'Are you working harder instead of smarter? Here are 5 essential tools that streamlined my entire workflow this year! Check the link in bio for the breakdown. #creatoreconomy #productivity',
            platform: 'Instagram',
            contentType: 'Carousel',
            imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60',
            status: 'Published',
            scheduledDate: now,
            likes: 1240,
            comments: 86,
            shares: 42,
          },
          {
            userId: user._id,
            title: 'My Desk Setup Tour & Camera Gear',
            caption: 'Full 4K studio walk-through of the lighting, mic setup, and editing rig I use daily. Drops this Friday at 6 PM EST!',
            platform: 'YouTube',
            contentType: 'Video',
            imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=60',
            status: 'Scheduled',
            scheduledDate: scheduledDate1,
            likes: 0,
            comments: 0,
            shares: 0,
          },
          {
            userId: user._id,
            title: 'How I Grew from 0 to 25k Audience with Consistency',
            caption: 'Lessons learned over 12 months of daily content publishing: 1. Value over vanity metrics. 2. Engaging with replies. 3. Systematizing ideas.',
            platform: 'LinkedIn',
            contentType: 'Post',
            imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60',
            status: 'Published',
            scheduledDate: now,
            likes: 856,
            comments: 94,
            shares: 61,
          },
          {
            userId: user._id,
            title: 'Behind the Scenes: Editing Workflow Reel',
            caption: 'A quick 30-second snapshot of color grading and sound design in DaVinci Resolve. What editing software do you use?',
            platform: 'Instagram',
            contentType: 'Reel',
            imageUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&auto=format&fit=crop&q=60',
            status: 'Draft',
            scheduledDate: scheduledDate2,
            likes: 0,
            comments: 0,
            shares: 0,
          },
        ]);
      } catch (seedErr) {
        console.log('Starter sample seeding skipped:', seedErr.message);
      }
    }

    const token = generateToken(user._id);

    return res.status(201).json({
      success: true,
      message: 'Account created successfully!',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        bio: user.bio,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Registration Error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error during registration',
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        bio: user.bio,
        role: user.role || 'creator',
      },
    });
  } catch (error) {
    console.error('Login Error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error during login',
    });
  }
};

const getMe = async (req, res) => {
  try {

    return res.status(200).json({
      success: true,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        bio: req.user.bio,
        role: req.user.role || 'creator',
        createdAt: req.user.createdAt,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve profile',
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
};
