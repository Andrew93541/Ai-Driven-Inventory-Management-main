const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String,
    department: String
});

const User = mongoose.model('User', userSchema);

mongoose.connect('mongodb://localhost:27017/ai_inventory')
.then(async () => {
    console.log('Connected to MongoDB');
    await User.deleteMany({});
    
    const users = [
        { name: 'Admin', email: 'admin@college.edu', password: await bcrypt.hash('admin123', 10), role: 'admin', department: 'admin' },
        { name: 'Lab Staff', email: 'staff@college.edu', password: await bcrypt.hash('staff123', 10), role: 'staff', department: 'lab' },
        { name: 'Library Manager', email: 'library@college.edu', password: await bcrypt.hash('library123', 10), role: 'staff', department: 'library' },
        { name: 'Sports Coordinator', email: 'sports@college.edu', password: await bcrypt.hash('sports123', 10), role: 'staff', department: 'sports' }
    ];
    
    await User.insertMany(users);
    console.log('Users created');
    process.exit(0);
})
.catch(err => {
    console.error(err);
    process.exit(1);
});