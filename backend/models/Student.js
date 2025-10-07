const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollno: { type: String, required: true },
  gender: { type: String, required: true },
  skills: [String]
});

module.exports = mongoose.model('Student', studentSchema);
