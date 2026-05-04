const express = require('express');
const { addSensorData, getSensorData } = require('../controllers/sensorController');

const router = express.Router();

router.post('/data', addSensorData);
router.get('/data', getSensorData);

module.exports = router;
