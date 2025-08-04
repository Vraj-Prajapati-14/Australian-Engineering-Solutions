const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

const testCategoriesAPI = async () => {
  console.log('Testing Categories API...\n');

  try {
    // Test 1: Get all categories (public)
    console.log('1. Testing GET /api/categories (public)...');
    const response1 = await axios.get(`${BASE_URL}/api/categories`);
    console.log('✅ Success:', response1.data.length, 'categories found');
    console.log('Sample categories:', response1.data.slice(0, 3).map(c => c.name));
    console.log('');

    // Test 2: Get categories by type (public)
    console.log('2. Testing GET /api/categories/service (public)...');
    const response2 = await axios.get(`${BASE_URL}/api/categories/service`);
    console.log('✅ Success:', response2.data.length, 'service categories found');
    console.log('Service categories:', response2.data.map(c => c.name));
    console.log('');

    // Test 3: Get categories by type (public)
    console.log('3. Testing GET /api/categories/project (public)...');
    const response3 = await axios.get(`${BASE_URL}/api/categories/project`);
    console.log('✅ Success:', response3.data.length, 'project categories found');
    console.log('Project categories:', response3.data.map(c => c.name));
    console.log('');

    // Test 4: Get categories by type (public)
    console.log('4. Testing GET /api/categories/blog (public)...');
    const response4 = await axios.get(`${BASE_URL}/api/categories/blog`);
    console.log('✅ Success:', response4.data.length, 'blog categories found');
    console.log('Blog categories:', response4.data.map(c => c.name));
    console.log('');

    // Test 5: Get category types (public)
    console.log('5. Testing GET /api/categories/types/all (public)...');
    const response5 = await axios.get(`${BASE_URL}/api/categories/types/all`);
    console.log('✅ Success:', response5.data.length, 'category types found');
    console.log('Category types:', response5.data);
    console.log('');

    console.log('🎉 All public API tests passed!');
    console.log('\nNote: Admin endpoints require authentication and cannot be tested without a valid JWT token.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
};

// Run the test
testCategoriesAPI();