const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/healthtracker';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error('MongoDB Connection Error:', err));

// Health Data Schema
const healthDataSchema = new mongoose.Schema({
  date: { type: Date, required: true, default: Date.now },
  weight: { type: Number },
  bloodPressure: {
    systolic: { type: Number },
    diastolic: { type: Number }
  },
  heartRate: { type: Number },
  steps: { type: Number },
  calories: { type: Number },
  sleepHours: { type: Number },
  mood: { type: String, enum: ['excellent', 'good', 'okay', 'poor', 'terrible'] },
  notes: { type: String }
}, { timestamps: true });

const HealthData = mongoose.model('HealthData', healthDataSchema);

// Routes

// Get all health records
app.get('/api/health', async (req, res) => {
  try {
    const records = await HealthData.find().sort({ date: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single health record
app.get('/api/health/:id', async (req, res) => {
  try {
    const record = await HealthData.findById(req.params.id);
    if (!record) {
      return res.status(404).json({ error: 'Record not found' });
    }
    res.json(record);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new health record
app.post('/api/health', async (req, res) => {
  try {
    const record = new HealthData(req.body);
    await record.save();
    res.status(201).json(record);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update health record
app.put('/api/health/:id', async (req, res) => {
  try {
    const record = await HealthData.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!record) {
      return res.status(404).json({ error: 'Record not found' });
    }
    res.json(record);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete health record
app.delete('/api/health/:id', async (req, res) => {
  try {
    const record = await HealthData.findByIdAndDelete(req.params.id);
    if (!record) {
      return res.status(404).json({ error: 'Record not found' });
    }
    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get statistics
app.get('/api/health/stats/summary', async (req, res) => {
  try {
    const records = await HealthData.find();
    
    const stats = {
      totalRecords: records.length,
      avgWeight: records.filter(r => r.weight).length > 0 
        ? (records.filter(r => r.weight).reduce((sum, r) => sum + r.weight, 0) / records.filter(r => r.weight).length).toFixed(1)
        : null,
      avgHeartRate: records.filter(r => r.heartRate).length > 0
        ? Math.round(records.filter(r => r.heartRate).reduce((sum, r) => sum + r.heartRate, 0) / records.filter(r => r.heartRate).length)
        : null,
      totalSteps: records.filter(r => r.steps).reduce((sum, r) => sum + r.steps, 0),
      avgSleepHours: records.filter(r => r.sleepHours).length > 0
        ? (records.filter(r => r.sleepHours).reduce((sum, r) => sum + r.sleepHours, 0) / records.filter(r => r.sleepHours).length).toFixed(1)
        : null
    };
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

