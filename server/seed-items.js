const mongoose = require('mongoose');
const Item = require('./models/Item');

mongoose.connect('mongodb://localhost:27017/ai_inventory')
.then(async () => {
    console.log('Connected to MongoDB');
    
    await Item.deleteMany({});
    
    const items = [
        { name: 'Laptop', category: 'electronics', quantity: 25, department: 'lab', minStockLevel: 5, location: 'Lab A' },
        { name: 'Microscope', category: 'lab_equipment', quantity: 15, department: 'lab', minStockLevel: 3, location: 'Lab B' },
        { name: 'Textbooks', category: 'books', quantity: 100, department: 'library', minStockLevel: 20, location: 'Library' },
        { name: 'Basketball', category: 'sports', quantity: 8, department: 'sports', minStockLevel: 3, location: 'Sports Complex' },
        { name: 'Office Chair', category: 'furniture', quantity: 12, department: 'admin', minStockLevel: 2, location: 'Admin Building' },
        { name: 'Printer Paper', category: 'office_supplies', quantity: 50, department: 'general', minStockLevel: 10, location: 'Storage' }
    ];
    
    await Item.insertMany(items);
    console.log('Items created:', items.length);
    process.exit(0);
})
.catch(err => {
    console.error(err);
    process.exit(1);
});