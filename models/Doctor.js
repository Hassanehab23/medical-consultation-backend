const mongoose = require('mongoose');

const availabilitySchema = new mongoose.Schema({
  day: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true }
}, { _id: false }); // هنا منعنا الـ _id لكل عنصر في الـ array

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  image: { type: String },
  availability: [availabilitySchema] // هنا استخدمنا الـ sub-schema
});

module.exports = mongoose.model('Doctor', doctorSchema);
