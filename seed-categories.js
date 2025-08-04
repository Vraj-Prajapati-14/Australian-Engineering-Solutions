const mongoose = require('mongoose');
require('dotenv').config();

const Category = require('./models/Category');

// Initial categories data
const initialCategories = [
  // Service Categories
  { name: 'Mechanical Design & Engineering', type: 'service' },
  { name: 'HVAC & Building Systems', type: 'service' },
  { name: 'Simulation & Analysis', type: 'service' },
  { name: 'Prototyping & Visualization', type: 'service' },
  { name: 'Software & Training', type: 'service' },
  { name: 'Operational Consulting', type: 'service' },
  
  // Project Categories
  { name: 'Mechanical Design', type: 'project' },
  { name: 'HVAC Systems', type: 'project' },
  { name: 'Product Development', type: 'project' },
  { name: 'Simulation & Analysis', type: 'project' },
  { name: 'Prototyping', type: 'project' },
  { name: 'Process Improvement', type: 'project' },
  
  // Blog Categories
  { name: 'Mechanical Design', type: 'blog' },
  { name: 'HVAC Systems', type: 'blog' },
  { name: 'Simulation & Analysis', type: 'blog' },
  { name: 'Industry Insights', type: 'blog' },
  { name: 'Technology Trends', type: 'blog' },
  { name: 'Case Studies', type: 'blog' },
  { name: 'Best Practices', type: 'blog' },
  
  // Team Departments
  { name: 'Mechanical Design', type: 'team' },
  { name: 'HVAC Engineering', type: 'team' },
  { name: 'Simulation & Analysis', type: 'team' },
  { name: 'Project Management', type: 'team' },
  { name: 'Quality Assurance', type: 'team' },
  { name: 'Research & Development', type: 'team' },
  
  // Testimonial Categories
  { name: 'Mechanical Design', type: 'testimonial' },
  { name: 'HVAC Systems', type: 'testimonial' },
  { name: 'Simulation & Analysis', type: 'testimonial' },
  { name: 'Consulting', type: 'testimonial' },
  { name: 'Training', type: 'testimonial' },
  { name: 'General', type: 'testimonial' }
];

const seedCategories = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to MongoDB');
    
    // Clear existing categories
    await Category.deleteMany({});
    console.log('Cleared existing categories');
    
    // Insert new categories
    const categories = await Category.insertMany(initialCategories);
    console.log(`Successfully seeded ${categories.length} categories`);
    
    // Display the seeded categories
    console.log('\nSeeded Categories:');
    const categoriesByType = {};
    categories.forEach(cat => {
      if (!categoriesByType[cat.type]) {
        categoriesByType[cat.type] = [];
      }
      categoriesByType[cat.type].push(cat.name);
    });
    
    Object.keys(categoriesByType).forEach(type => {
      console.log(`\n${type.toUpperCase()} Categories:`);
      categoriesByType[type].forEach(name => {
        console.log(`  - ${name}`);
      });
    });
    
    console.log('\nCategory seeding completed successfully!');
    
  } catch (error) {
    console.error('Error seeding categories:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the seed function
seedCategories();