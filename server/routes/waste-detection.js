const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
    const Item = require('../models/Item');
    const items = await Item.find({ department: req.user.department });
    
    const alerts = [];
    const now = Date.now();
    
    items.forEach(item => {
        const lastUsed = new Date(item.updatedAt);
        const daysSinceUse = (now - lastUsed) / (24 * 60 * 60 * 1000);
        
        if (daysSinceUse > 90 && item.quantity > 0) {
            alerts.push({
                item: item.name,
                severity: 'high',
                message: 'Underutilized for 90+ days',
                lastUsed: Math.floor(daysSinceUse)
            });
        }
        
        if (item.quantity > item.minStockLevel * 5) {
            alerts.push({
                item: item.name,
                severity: 'medium',
                message: 'Overstocked - consider redistribution',
                lastUsed: Math.floor(daysSinceUse)
            });
        }
    });
    
    res.json({ success: true, alerts });
});

module.exports = router;