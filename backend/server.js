const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const Student = require('./models/Student');

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB URI: replace <username>, <password>, <dbname> with your values
const MONGO_URI = 'mongodb+srv://pravallikareddymamidi_db_user:Jx6eynChgErn6yYl@cluster0.tp8mh0y.mongodb.net/studentdb?retryWrites=true&w=majority';


mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

app.use(cors());
app.use(bodyParser.json());

app.post('/api/student', async (req, res) => {
  const { name, rollno, gender, skills } = req.body;

  if (!name || !rollno || !gender) {
    return res.status(400).json({ error: 'Name, Roll No, and Gender are required' });
  }

  try {
    const student = new Student({
      name,
      rollno,
      gender,
      skills: skills ? skills.split(',').map(s => s.trim()) : []
    });

    const savedStudent = await student.save();
    res.json(savedStudent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/student', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
