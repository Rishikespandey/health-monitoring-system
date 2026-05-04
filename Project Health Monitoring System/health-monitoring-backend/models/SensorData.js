const mongoose = require('mongoose');

const sensorDataSchema = new mongoose.Schema({
  temperature: Number,
  heartRate: Number,
  spo2: Number,
  timestamp: { type: Date, default: Date.now }  // Automatically set timestamp
});

module.exports = mongoose.model('SensorData', sensorDataSchema);
