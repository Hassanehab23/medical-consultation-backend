const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

const createAppointment = async (req, res) => {
  try {
    const { patientName, patientEmail, patientPhone } = req.body;
    const doctorId = req.params.doctorId; // ID الدكتور من البرامز

    // 1️⃣ التأكد من وجود الدكتور
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    // 2️⃣ التأكد من المريض: لو موجود مسبقاً، استخدم نفس الـ ID
    let patient = await Patient.findOne({ 
      name: patientName, 
      email: patientEmail, 
      phone: patientPhone 
    });

    if (!patient) {
      patient = await Patient.create({ name: patientName, email: patientEmail, phone: patientPhone });
    }

    // 3️⃣ حساب رقم الحجز الجديد
    const pendingCount = await Appointment.countDocuments({ doctor: doctorId });
    const bookingNumber = pendingCount + 1;

    // 4️⃣ إنشاء الحجز
    const appointment = await Appointment.create({
      doctor: doctorId,
      patient: patient._id,
      date: new Date(), // تاريخ الحجز الحالي
      time: doctor.availability[0]?.startTime || 'Not set', // أول وقت متاح
      bookingNumber,
      status: 'pending'
    });

    // 5️⃣ الرد للمستخدم
    res.status(201).json({
      message: 'Booking Successfully',
      patientId: patient._id,
      patientName: patient.name,
      patientEmail: patient.email,
      patientPhone: patient.phone,
      doctorName: doctor.name,
      bookingNumber,
      Date: appointment.date.toISOString().split('T')[0],
      Time: appointment.time,
      doctorTime: doctor.availability[0] ? `${doctor.availability[0].startTime} - ${doctor.availability[0].endTime}` : 'Not set'
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().populate('doctor');

    const formatted = appointments.map(app => ({
      appointmentId: app._id,
      patientName: app.patientName,
      patientEmail: app.patientEmail,
      patientPhone: app.patientPhone,
      doctorName: app.doctor ? app.doctor.name : "Doctor Deleted",
      bookingNumber: app.bookingNumber,
      date: app.date,
      time: app.time,
      status: app.status
    }));

    res.json(formatted);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteAllAppointments = async (req, res) => {
  try {
    await Appointment.deleteMany({});
    res.json({ message: "All appointments deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;

    const deleted = await Appointment.findByIdAndDelete(appointmentId);

    if (!deleted) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ message: "Appointment deleted successfully" });
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



module.exports = { createAppointment, getAppointments,deleteAllAppointments,deleteAppointment };
