const mongoose = require('mongoose');
require('dotenv').config();

const Category = require('./models/Category');

const fixCategoryIndex = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to MongoDB');
    
    // Drop the old unique index on name field
    try {
      await Category.collection.dropIndex('name_1');
      console.log('Dropped old unique index on name field');
    } catch (error) {
      console.log('Old index not found or already dropped');
    }
    
    // Create the new compound unique index
    await Category.collection.createIndex({ name: 1, type: 1 }, { unique: true });
    console.log('Created new compound unique index on name + type');
    
    // Verify the index was created
    const indexes = await Category.collection.indexes();
    console.log('\nCurrent indexes:');
    indexes.forEach(index => {
      console.log(`- ${index.name}: ${JSON.stringify(index.key)}`);
    });
    
    console.log('\nIndex fix completed successfully!');
    
  } catch (error) {
    console.error('Error fixing category index:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the fix function
fixCategoryIndex();