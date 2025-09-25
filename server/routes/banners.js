const express = require('express');
const Banner = require('../models/Banner');
const { authenticateAdmin } = require('../middleware/auth');

const router = express.Router();

// GET all banners (public)
router.get('/', async (req, res) => {
  try {
    const banners = await Banner.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      banners
    });

  } catch (error) {
    console.error('Error fetching banners:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch banners',
      error: error.message
    });
  }
});

// GET all banners for admin (admin only)
router.get('/admin', authenticateAdmin, async (req, res) => {
  try {
    const banners = await Banner.find()
      .sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      banners
    });

  } catch (error) {
    console.error('Error fetching admin banners:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch banners',
      error: error.message
    });
  }
});

// GET single banner (public)
router.get('/:id', async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    
    if (!banner) {
      return res.status(404).json({
        success: false,
        message: 'Banner not found'
      });
    }

    res.status(200).json({
      success: true,
      banner
    });

  } catch (error) {
    console.error('Error fetching banner:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch banner',
      error: error.message
    });
  }
});

// CREATE new banner (admin only)
router.post('/', authenticateAdmin, async (req, res) => {
  try {
    const { title, subtitle, description, imageURL, buttonText, buttonLink, order } = req.body;

    const banner = new Banner({
      title,
      subtitle,
      description,
      imageURL,
      buttonText: buttonText || 'Shop Now',
      buttonLink: buttonLink || '#products',
      order: order || 0
    });

    await banner.save();

    res.status(201).json({
      success: true,
      message: 'Banner created successfully',
      banner
    });

  } catch (error) {
    console.error('Error creating banner:', error);
    res.status(400).json({
      success: false,
      message: 'Failed to create banner',
      error: error.message
    });
  }
});

// UPDATE banner (admin only)
router.put('/:id', authenticateAdmin, async (req, res) => {
  try {
    const { title, subtitle, description, imageURL, buttonText, buttonLink, order, isActive } = req.body;

    const banner = await Banner.findByIdAndUpdate(
      req.params.id,
      {
        title,
        subtitle,
        description,
        imageURL,
        buttonText: buttonText || 'Shop Now',
        buttonLink: buttonLink || '#products',
        order: order || 0,
        isActive: isActive !== undefined ? isActive : true
      },
      { new: true, runValidators: true }
    );

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: 'Banner not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Banner updated successfully',
      banner
    });

  } catch (error) {
    console.error('Error updating banner:', error);
    res.status(400).json({
      success: false,
      message: 'Failed to update banner',
      error: error.message
    });
  }
});

// DELETE banner (admin only)
router.delete('/:id', authenticateAdmin, async (req, res) => {
  try {
    const banner = await Banner.findByIdAndDelete(req.params.id);

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: 'Banner not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Banner deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting banner:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete banner',
      error: error.message
    });
  }
});

module.exports = router;