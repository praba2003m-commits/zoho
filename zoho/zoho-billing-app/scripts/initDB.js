const { sequelize, testConnection } = require('../lib/database');
require('../models/associations');

const initDatabase = async () => {
  try {
    await testConnection();
    await sequelize.sync({ force: false, alter: true });
    console.log('✅ Database synchronized successfully');
    await createSampleData();
    console.log('🎉 Database initialization completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  }
};

const createSampleData = async () => {
  const { Customer, Product } = require('../models/associations');
  
  await Customer.bulkCreate([
    {
      name: 'Acme Inc',
      email: 'contact@acme.com',
      phone: '+1 (555) 123-4567',
      company: 'Acme Corporation'
    },
    {
      name: 'Globex Corporation',
      email: 'info@globex.com',
      phone: '+1 (555) 987-6543',
      company: 'Globex Corp'
    }
  ], { ignoreDuplicates: true });

  await Product.bulkCreate([
    {
      name: 'Basic Plan',
      description: 'Basic subscription plan',
      sku: 'PLAN-BASIC',
      price: 29.99,
      taxRate: 10.0
    },
    {
      name: 'Pro Plan',
      description: 'Professional subscription plan',
      sku: 'PLAN-PRO',
      price: 59.99,
      taxRate: 10.0
    }
  ], { ignoreDuplicates: true });

  console.log('📊 Sample data created successfully');
};

if (require.main === module) {
  initDatabase();
}

module.exports = initDatabase;
