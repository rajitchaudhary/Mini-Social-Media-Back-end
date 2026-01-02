import express from 'express';
import Post from '../models/Post.js';
import cloudinary from '../config/cloudinary.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.post('/', upload.single('image'), async (req, res, next) => {
  try {
    const { caption } = req.body;

    if (!caption || caption.trim() === '') {
      const error = new Error('Caption is required');
      error.statusCode = 400;
      return next(error);
    }

    if (!req.file) {
      const error = new Error('Image is required');
      error.statusCode = 400;
      return next(error);
    }

    const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

    const result = await cloudinary.uploader.upload(base64Image, {
      folder: 'social-media-posts',
      resource_type: 'image'
    });

    const post = await Post.create({
      imageUrl: result.secure_url,
      caption: caption.trim()
    });

    res.status(201).json({
      success: true,
      data: post
    });
  } catch (error) {
    if (error.message.includes('File too large')) {
      error.statusCode = 400;
      error.message = 'Image size must be less than 1MB';
    }
    next(error);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    next(error);
  }
});

router.post('/:id/comments', async (req, res, next) => {
  try {
    const { text } = req.body;
    const { id } = req.params;

    if (!text || text.trim() === '') {
      const error = new Error('Comment text is required');
      error.statusCode = 400;
      return next(error);
    }

    const post = await Post.findById(id);

    if (!post) {
      const error = new Error('Post not found');
      error.statusCode = 404;
      return next(error);
    }

    post.comments.push({
      text: text.trim(),
      createdAt: new Date()
    });

    await post.save();

    res.status(201).json({
      success: true,
      data: post
    });
  } catch (error) {
    if (error.name === 'CastError') {
      error.statusCode = 400;
      error.message = 'Invalid post ID';
    }
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const post = await Post.findById(id);
    
    if (!post) {
      const error = new Error('Post not found');
      error.statusCode = 404;
      return next(error);
    }

    // Extract public_id from the image URL for Cloudinary deletion
    const publicId = post.imageUrl.split('/').pop().split('.')[0];
    
    // Delete image from Cloudinary
    await cloudinary.uploader.destroy(`social-media-posts/${publicId}`);
    
    // Delete post from database
    await Post.findByIdAndDelete(id);
    
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    if (error.name === 'CastError') {
      error.statusCode = 400;
      error.message = 'Invalid post ID';
    }
    next(error);
  }
});

export default router;
