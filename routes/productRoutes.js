const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// @route   GET /api/products
// @desc    Get all products
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { page = 1, limit = 10, category, search, sort = 'createdAt' } = req.query;

        // Build query
        let query = { isActive: true };

        // Category filter
        if (category) {
            query.category = category;
        }

        // Search functionality
        if (search) {
            query.$text = { $search: search };
        }

        // Calculate skip value for pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);

        // Build sort object
        let sortObj = {};
        if (sort === 'price') {
            sortObj.price = 1;
        } else if (sort === 'price-desc') {
            sortObj.price = -1;
        } else if (sort === 'name') {
            sortObj.name = 1;
        } else {
            sortObj.createdAt = -1;
        }

        // Execute query with pagination
        const products = await Product.find(query)
            .sort(sortObj)
            .limit(parseInt(limit))
            .skip(skip);

        // Get total count for pagination
        const total = await Product.countDocuments(query);

        res.status(200).json({
            status: 'success',
            results: products.length,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / parseInt(limit)),
                totalItems: total,
                itemsPerPage: parseInt(limit)
            },
            data: {
                products
            }
        });
    } catch (error) {
        console.error('Get products error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Error fetching products'
        });
    }
});

// @route   GET /api/products/:id
// @desc    Get single product by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                status: 'error',
                message: 'Product not found'
            });
        }

        if (!product.isActive) {
            return res.status(404).json({
                status: 'error',
                message: 'Product is not available'
            });
        }

        res.status(200).json({
            status: 'success',
            data: {
                product
            }
        });
    } catch (error) {
        console.error('Get product error:', error);
        
        if (error.name === 'CastError') {
            return res.status(400).json({
                status: 'error',
                message: 'Invalid product ID'
            });
        }

        res.status(500).json({
            status: 'error',
            message: 'Error fetching product'
        });
    }
});

// @route   GET /api/products/categories
// @desc    Get all product categories
// @access  Public
router.get('/categories', async (req, res) => {
    try {
        const categories = await Product.distinct('category', { isActive: true });

        res.status(200).json({
            status: 'success',
            data: {
                categories
            }
        });
    } catch (error) {
        console.error('Get categories error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Error fetching categories'
        });
    }
});

module.exports = router; 