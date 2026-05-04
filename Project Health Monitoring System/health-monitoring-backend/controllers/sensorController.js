const Joi = require('joi'); // Joi for validation
const SensorData = require('../models/SensorData');

// Validation schema using Joi
const sensorDataSchema = Joi.object({
  temperature: Joi.number().required().min(-50).max(50), // Optional range, adjust as needed
  heartRate: Joi.number().required().min(40).max(180),  // Optional range, adjust as needed
  spo2: Joi.number().required().min(70).max(100)         // Optional range, adjust as needed
});

const addSensorData = async (req, res) => {
  // Validate incoming data
  const { error } = sensorDataSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: 'Invalid data', error: error.details });
  }

  try {
    const { temperature, heartRate, spo2 } = req.body;
    const newData = new SensorData({ temperature, heartRate, spo2 });
    await newData.save();
    res.status(201).json({ message: 'Data saved successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error saving data', error: err.message });
  }
};

const getSensorData = async (req, res) => {
  try {
    const data = await SensorData.find().sort({ timestamp: -1 }).limit(10);
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving data', error: err.message });
  }
};

module.exports = { addSensorData, getSensorData };
