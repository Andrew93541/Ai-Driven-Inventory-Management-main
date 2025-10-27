require('dotenv').config();

// Use local MongoDB for demo purposes
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai_inventory';

module.exports = {
  PORT: process.env.PORT || 5000,
  MONGODB_URI: MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_in_production_2024',
  NODE_ENV: process.env.NODE_ENV || 'development'
}; 