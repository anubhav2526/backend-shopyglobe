const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';

// Test data
const testUser = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123'
};

let authToken = '';

// Test functions
async function testHealthCheck() {
    try {
        const response = await axios.get('http://localhost:3000/health');
        console.log('✅ Health check passed:', response.data);
        return true;
    } catch (error) {
        console.log('❌ Health check failed:', error.message);
        return false;
    }
}

async function testUserRegistration() {
    try {
        const response = await axios.post(`${BASE_URL}/auth/register`, testUser);
        console.log('✅ User registration passed:', response.data.message);
        return true;
    } catch (error) {
        console.log('❌ User registration failed:', error.response?.data?.message || error.message);
        return false;
    }
}

async function testUserLogin() {
    try {
        const response = await axios.post(`${BASE_URL}/auth/login`, {
            email: testUser.email,
            password: testUser.password
        });
        authToken = response.data.data.token;
        console.log('✅ User login passed:', response.data.message);
        return true;
    } catch (error) {
        console.log('❌ User login failed:', error.response?.data?.message || error.message);
        return false;
    }
}

async function testGetProducts() {
    try {
        const response = await axios.get(`${BASE_URL}/products`);
        console.log('✅ Get products passed:', `${response.data.results} products found`);
        return response.data.data.products[0]?._id || null;
    } catch (error) {
        console.log('❌ Get products failed:', error.response?.data?.message || error.message);
        return null;
    }
}

async function testGetProductById(productId) {
    if (!productId) {
        console.log('⚠️  Skipping get product by ID - no product ID available');
        return false;
    }
    
    try {
        const response = await axios.get(`${BASE_URL}/products/${productId}`);
        console.log('✅ Get product by ID passed:', response.data.data.product.name);
        return true;
    } catch (error) {
        console.log('❌ Get product by ID failed:', error.response?.data?.message || error.message);
        return false;
    }
}

async function testAddToCart(productId) {
    if (!productId || !authToken) {
        console.log('⚠️  Skipping add to cart - missing product ID or auth token');
        return false;
    }
    
    try {
        const response = await axios.post(`${BASE_URL}/cart`, {
            productId,
            quantity: 2
        }, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        console.log('✅ Add to cart passed:', response.data.message);
        return true;
    } catch (error) {
        console.log('❌ Add to cart failed:', error.response?.data?.message || error.message);
        return false;
    }
}

async function testGetCart() {
    if (!authToken) {
        console.log('⚠️  Skipping get cart - no auth token available');
        return false;
    }
    
    try {
        const response = await axios.get(`${BASE_URL}/cart`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        console.log('✅ Get cart passed:', `${response.data.data.cart.items.length} items in cart`);
        return true;
    } catch (error) {
        console.log('❌ Get cart failed:', error.response?.data?.message || error.message);
        return false;
    }
}

async function testUpdateCart(productId) {
    if (!productId || !authToken) {
        console.log('⚠️  Skipping update cart - missing product ID or auth token');
        return false;
    }
    
    try {
        const response = await axios.put(`${BASE_URL}/cart/${productId}`, {
            quantity: 3
        }, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        console.log('✅ Update cart passed:', response.data.message);
        return true;
    } catch (error) {
        console.log('❌ Update cart failed:', error.response?.data?.message || error.message);
        return false;
    }
}

async function testRemoveFromCart(productId) {
    if (!productId || !authToken) {
        console.log('⚠️  Skipping remove from cart - missing product ID or auth token');
        return false;
    }
    
    try {
        const response = await axios.delete(`${BASE_URL}/cart/${productId}`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        console.log('✅ Remove from cart passed:', response.data.message);
        return true;
    } catch (error) {
        console.log('❌ Remove from cart failed:', error.response?.data?.message || error.message);
        return false;
    }
}

// Run all tests
async function runTests() {
    console.log('🚀 Starting API Tests...\n');
    
    const results = {
        healthCheck: await testHealthCheck(),
        registration: await testUserRegistration(),
        login: await testUserLogin(),
        getProducts: await testGetProducts(),
        getProductById: await testGetProductById(await testGetProducts()),
        addToCart: await testAddToCart(await testGetProducts()),
        getCart: await testGetCart(),
        updateCart: await testUpdateCart(await testGetProducts()),
        removeFromCart: await testRemoveFromCart(await testGetProducts())
    };
    
    console.log('\n📊 Test Results Summary:');
    console.log('========================');
    Object.entries(results).forEach(([test, result]) => {
        const status = result ? '✅ PASS' : '❌ FAIL';
        console.log(`${test}: ${status}`);
    });
    
    const passedTests = Object.values(results).filter(Boolean).length;
    const totalTests = Object.keys(results).length;
    
    console.log(`\n🎯 Overall: ${passedTests}/${totalTests} tests passed`);
    
    if (passedTests === totalTests) {
        console.log('🎉 All tests passed! API is working correctly.');
    } else {
        console.log('⚠️  Some tests failed. Please check the server and database connection.');
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    runTests().catch(console.error);
}

module.exports = { runTests }; 