const express = require('express');
const { body, validationResult } = require('express-validator');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Apply authentication middleware to all cart routes
router.use(protect);

// @route   GET /api/cart
// @desc    Get user's cart
// @access  Private
router.get('/', async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user.id }).populate({
            path: 'items.product',
            select: 'name price imageUrl category'
        });

        if (!cart) {
            // Create empty cart if it doesn't exist
            cart = await Cart.create({
                user: req.user.id,
                items: [],
                totalAmount: 0
            });
        }

        res.status(200).json({
            status: 'success',
            data: {
                cart
            }
        });
    } catch (error) {
        console.error('Get cart error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Error fetching cart'
        });
    }
});

// @route   POST /api/cart
// @desc    Add product to cart
// @access  Private
router.post('/', [
    body('productId')
        .notEmpty()
        .withMessage('Product ID is required'),
    body('quantity')
        .isInt({ min: 1 })
        .withMessage('Quantity must be at least 1')
], async (req, res) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors: errors.array()
            });
        }

        const { productId, quantity } = req.body;

        // Check if product exists and is active
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({
                status: 'error',
                message: 'Product not found'
            });
        }

        if (!product.isActive) {
            return res.status(400).json({
                status: 'error',
                message: 'Product is not available'
            });
        }

        // Check stock availability
        if (product.stockQuantity < quantity) {
            return res.status(400).json({
                status: 'error',
                message: `Only ${product.stockQuantity} items available in stock`
            });
        }

        // Find or create cart
        let cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            cart = new Cart({
                user: req.user.id,
                items: []
            });
        }

        // Check if product already exists in cart
        const existingItemIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        );

        if (existingItemIndex > -1) {
            // Update quantity if product already exists
            const newQuantity = cart.items[existingItemIndex].quantity + quantity;
            
            if (product.stockQuantity < newQuantity) {
                return res.status(400).json({
                    status: 'error',
                    message: `Cannot add ${quantity} more items. Only ${product.stockQuantity - cart.items[existingItemIndex].quantity} additional items available`
                });
            }
            
            cart.items[existingItemIndex].quantity = newQuantity;
        } else {
            // Add new item to cart
            cart.items.push({
                product: productId,
                quantity,
                price: product.price
            });
        }

        await cart.save();

        // Populate product details for response
        await cart.populate({
            path: 'items.product',
            select: 'name price imageUrl category'
        });

        res.status(200).json({
            status: 'success',
            message: 'Product added to cart successfully',
            data: {
                cart
            }
        });
    } catch (error) {
        console.error('Add to cart error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Error adding product to cart'
        });
    }
});

// @route   PUT /api/cart/:productId
// @desc    Update product quantity in cart
// @access  Private
router.put('/:productId', [
    body('quantity')
        .isInt({ min: 1 })
        .withMessage('Quantity must be at least 1')
], async (req, res) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors: errors.array()
            });
        }

        const { productId } = req.params;
        const { quantity } = req.body;

        // Check if product exists
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({
                status: 'error',
                message: 'Product not found'
            });
        }

        // Check stock availability
        if (product.stockQuantity < quantity) {
            return res.status(400).json({
                status: 'error',
                message: `Only ${product.stockQuantity} items available in stock`
            });
        }

        // Find cart
        const cart = await Cart.findOne({ user: req.user.id });
        if (!cart) {
            return res.status(404).json({
                status: 'error',
                message: 'Cart not found'
            });
        }

        // Find item in cart
        const itemIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        );

        if (itemIndex === -1) {
            return res.status(404).json({
                status: 'error',
                message: 'Product not found in cart'
            });
        }

        // Update quantity
        cart.items[itemIndex].quantity = quantity;
        await cart.save();

        // Populate product details for response
        await cart.populate({
            path: 'items.product',
            select: 'name price imageUrl category'
        });

        res.status(200).json({
            status: 'success',
            message: 'Cart updated successfully',
            data: {
                cart
            }
        });
    } catch (error) {
        console.error('Update cart error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Error updating cart'
        });
    }
});

// @route   DELETE /api/cart/:productId
// @desc    Remove product from cart
// @access  Private
router.delete('/:productId', async (req, res) => {
    try {
        const { productId } = req.params;

        // Find cart
        const cart = await Cart.findOne({ user: req.user.id });
        if (!cart) {
            return res.status(404).json({
                status: 'error',
                message: 'Cart not found'
            });
        }

        // Find and remove item from cart
        const itemIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        );

        if (itemIndex === -1) {
            return res.status(404).json({
                status: 'error',
                message: 'Product not found in cart'
            });
        }

        cart.items.splice(itemIndex, 1);
        await cart.save();

        // Populate product details for response
        await cart.populate({
            path: 'items.product',
            select: 'name price imageUrl category'
        });

        res.status(200).json({
            status: 'success',
            message: 'Product removed from cart successfully',
            data: {
                cart
            }
        });
    } catch (error) {
        console.error('Remove from cart error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Error removing product from cart'
        });
    }
});

// @route   DELETE /api/cart
// @desc    Clear entire cart
// @access  Private
router.delete('/', async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id });
        
        if (!cart) {
            return res.status(404).json({
                status: 'error',
                message: 'Cart not found'
            });
        }

        cart.items = [];
        await cart.save();

        res.status(200).json({
            status: 'success',
            message: 'Cart cleared successfully',
            data: {
                cart
            }
        });
    } catch (error) {
        console.error('Clear cart error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Error clearing cart'
        });
    }
});

module.exports = router; 