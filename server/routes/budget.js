const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
    const Item = require('../models/Item');
    const items = await Item.find({ department: req.user.department });
    
    const totalSpending = items.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);
    const budget = 50000;
    const remaining = budget - totalSpending;
    const savings = totalSpending * 0.15;
    
    const recommendations = [
        'Switch to bulk purchasing for 15% savings',
        'Reduce unnecessary equipment orders',
        'Consider refurbished items for non-critical use'
    ];
    
    res.json({
        success: true,
        totalSpending,
        budget,
        remaining,
        savings,
        recommendations
    });
});

module.exports = router;