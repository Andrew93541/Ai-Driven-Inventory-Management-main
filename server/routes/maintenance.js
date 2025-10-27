const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');

const maintenanceSchedule = [];

router.post('/', auth, (req, res) => {
    const { itemId, scheduledDate, notes } = req.body;
    const maintenance = {
        id: Date.now(),
        itemId,
        scheduledDate,
        notes,
        status: 'pending',
        createdAt: new Date()
    };
    maintenanceSchedule.push(maintenance);
    res.json({ success: true, maintenance });
});

router.get('/', auth, (req, res) => {
    res.json({ success: true, data: maintenanceSchedule });
});

router.put('/:id', auth, (req, res) => {
    const maintenance = maintenanceSchedule.find(m => m.id == req.params.id);
    if (maintenance) {
        Object.assign(maintenance, req.body);
        res.json({ success: true, maintenance });
    } else {
        res.status(404).json({ success: false, message: 'Not found' });
    }
});

module.exports = router;