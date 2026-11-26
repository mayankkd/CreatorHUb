const Post = require('../models/Post');

const getPosts = async (req, res) => {
  try {
    const { search, platform, status, contentType, creatorId } = req.query;

    const query = {};

    if (req.user.role === 'admin') {
      if (creatorId && creatorId !== 'All') {
        query.userId = creatorId;
      }
    } else {
      query.userId = req.user._id;
    }

    if (search && search.trim() !== '') {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [{ title: regex }, { caption: regex }];
    }

    if (platform && platform !== 'All') {
      query.platform = platform;
    }

    if (status && status !== 'All') {
      query.status = status;
    }

    if (contentType && contentType !== 'All') {
      query.contentType = contentType;
    }

    const posts = await Post.find(query)
      .populate('userId', 'name email avatar bio role')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    console.error('Get Posts Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve posts',
    });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('userId', 'name email avatar bio role');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    const postOwnerId = post.userId?._id ? post.userId._id.toString() : post.userId.toString();
    if (req.user.role !== 'admin' && postOwnerId !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this post',
      });
    }

    return res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    console.error('Get Post By ID Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve post details',
    });
  }
};

const createPost = async (req, res) => {
  try {

    if (req.user.role === 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin accounts operate in monitoring mode only. Only content creators can create and publish posts.',
      });
    }

    const {
      title,
      caption,
      platform,
      contentType,
      imageUrl,
      status,
      scheduledDate,
    } = req.body;

    if (!title || !caption) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both title and caption for the post',
      });
    }

    let likes = 0;
    let comments = 0;
    let shares = 0;

    if (status === 'Published') {
      likes = Math.floor(Math.random() * 400) + 120;
      comments = Math.floor(Math.random() * 45) + 10;
      shares = Math.floor(Math.random() * 25) + 5;
    }

    const newPost = await Post.create({
      userId: req.user._id,
      title: title.trim(),
      caption: caption.trim(),
      platform: platform || 'Instagram',
      contentType: contentType || 'Image',
      imageUrl: imageUrl || '',
      status: status || 'Draft',
      scheduledDate: scheduledDate ? new Date(scheduledDate) : null,
      likes,
      comments,
      shares,
    });

    const populatedPost = await Post.findById(newPost._id).populate('userId', 'name email avatar bio role');

    return res.status(201).json({
      success: true,
      message: 'Post created successfully!',
      data: populatedPost,
    });
  } catch (error) {
    console.error('Create Post Error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to create post',
    });
  }
};

const updatePost = async (req, res) => {
  try {
    let post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    if (req.user.role !== 'admin' && post.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to modify this post',
      });
    }

    const {
      title,
      caption,
      platform,
      contentType,
      imageUrl,
      status,
      scheduledDate,
    } = req.body;

    let likes = post.likes;
    let comments = post.comments;
    let shares = post.shares;

    if (status === 'Published' && post.status !== 'Published' && likes === 0) {
      likes = Math.floor(Math.random() * 300) + 80;
      comments = Math.floor(Math.random() * 30) + 8;
      shares = Math.floor(Math.random() * 15) + 4;
    }

    post.title = title !== undefined ? title.trim() : post.title;
    post.caption = caption !== undefined ? caption.trim() : post.caption;
    post.platform = platform || post.platform;
    post.contentType = contentType || post.contentType;
    post.imageUrl = imageUrl !== undefined ? imageUrl : post.imageUrl;
    post.status = status || post.status;
    post.scheduledDate = scheduledDate ? new Date(scheduledDate) : post.scheduledDate;
    post.likes = likes;
    post.comments = comments;
    post.shares = shares;

    const updatedPost = await post.save();
    const populated = await Post.findById(updatedPost._id).populate('userId', 'name email avatar bio role');

    return res.status(200).json({
      success: true,
      message: 'Post updated successfully!',
      data: populated,
    });
  } catch (error) {
    console.error('Update Post Error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to update post',
    });
  }
};

const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    if (req.user.role !== 'admin' && post.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this post',
      });
    }

    await post.deleteOne();

    return res.status(200).json({
      success: true,
      message: req.user.role === 'admin' ? 'Post removed by administrator' : 'Post deleted successfully',
      id: req.params.id,
    });
  } catch (error) {
    console.error('Delete Post Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete post',
    });
  }
};

module.exports = {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
