const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config({ path: './config.env' });

const sampleProducts = [
    {
        name: "iPhone 15 Pro",
        description: "Latest iPhone with A17 Pro chip, titanium design, and advanced camera system",
        price: 999.99,
        stockQuantity: 50,
        category: "Electronics",
        imageUrl: "https://via.placeholder.com/300x300?text=iPhone+15+Pro"
    },
    {
        name: "Samsung Galaxy S24",
        description: "Premium Android smartphone with AI features and stunning display",
        price: 899.99,
        stockQuantity: 45,
        category: "Electronics",
        imageUrl: "https://via.placeholder.com/300x300?text=Samsung+Galaxy+S24"
    },
    {
        name: "MacBook Air M2",
        description: "Ultra-thin laptop with M2 chip, perfect for productivity and creativity",
        price: 1199.99,
        stockQuantity: 30,
        category: "Electronics",
        imageUrl: "https://via.placeholder.com/300x300?text=MacBook+Air+M2"
    },
    {
        name: "Nike Air Max 270",
        description: "Comfortable running shoes with Air Max technology for maximum cushioning",
        price: 129.99,
        stockQuantity: 100,
        category: "Fashion",
        imageUrl: "https://via.placeholder.com/300x300?text=Nike+Air+Max+270"
    },
    {
        name: "Adidas Ultraboost 22",
        description: "Premium running shoes with responsive Boost midsole technology",
        price: 179.99,
        stockQuantity: 75,
        category: "Fashion",
        imageUrl: "https://via.placeholder.com/300x300?text=Adidas+Ultraboost+22"
    },
    {
        name: "Levi's 501 Original Jeans",
        description: "Classic straight-fit jeans with timeless style and comfort",
        price: 89.99,
        stockQuantity: 200,
        category: "Fashion",
        imageUrl: "https://via.placeholder.com/300x300?text=Levi's+501+Jeans"
    },
    {
        name: "Sony WH-1000XM5",
        description: "Premium noise-canceling headphones with exceptional sound quality",
        price: 349.99,
        stockQuantity: 25,
        category: "Electronics",
        imageUrl: "https://via.placeholder.com/300x300?text=Sony+WH-1000XM5"
    },
    {
        name: "Apple Watch Series 9",
        description: "Advanced smartwatch with health monitoring and fitness tracking",
        price: 399.99,
        stockQuantity: 40,
        category: "Electronics",
        imageUrl: "https://via.placeholder.com/300x300?text=Apple+Watch+Series+9"
    },
    {
        name: "Canon EOS R6 Mark II",
        description: "Professional mirrorless camera with 24.2MP sensor and 4K video",
        price: 2499.99,
        stockQuantity: 15,
        category: "Electronics",
        imageUrl: "https://via.placeholder.com/300x300?text=Canon+EOS+R6+Mark+II"
    },
    {
        name: "Dell XPS 13",
        description: "Ultra-portable laptop with InfinityEdge display and premium build",
        price: 1099.99,
        stockQuantity: 35,
        category: "Electronics",
        imageUrl: "https://via.placeholder.com/300x300?text=Dell+XPS+13"
    },
    {
        name: "Ray-Ban Aviator Classic",
        description: "Timeless aviator sunglasses with gold frame and green lenses",
        price: 159.99,
        stockQuantity: 60,
        category: "Fashion",
        imageUrl: "https://via.placeholder.com/300x300?text=Ray-Ban+Aviator"
    },
    {
        name: "Rolex Submariner",
        description: "Luxury dive watch with automatic movement and water resistance",
        price: 8999.99,
        stockQuantity: 5,
        category: "Fashion",
        imageUrl: "https://via.placeholder.com/300x300?text=Rolex+Submariner"
    }
];

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log('✅ Connected to MongoDB');

        // Clear existing products
        await Product.deleteMany({});
        console.log('🗑️  Cleared existing products');

        // Insert sample products
        const products = await Product.insertMany(sampleProducts);
        console.log(`✅ Inserted ${products.length} products`);

        console.log('🎉 Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

// Run seeder if this file is executed directly
if (require.main === module) {
    seedDatabase();
}

module.exports = { seedDatabase }; 