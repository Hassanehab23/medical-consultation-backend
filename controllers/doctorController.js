const Doctor = require('../models/Doctor');
//  اضافة دكتور واحد
const createDoctors = async (req, res) => {
  try {
    const { email } = req.body;

    // التحقق من وجود دكتور بنفس الايميل
    const existingDoctor = await Doctor.findOne({ email });
    if (existingDoctor) {
      return res.status(400).json({ message: 'Doctor with this email already exists' });
    }

    const doctor = await Doctor.create(req.body);
    res.status(201).json({
      message: 'Doctor added successfully',
      doctorId: doctor._id
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


//  جلب كل الدكاترة 
const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  جلب دكتور واحد
const getDoctor= async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json(doctor);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  حذف دكتور واحد
const deleteDoctor = async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ message: 'Doctor deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  حذف كل الدكاترة 
const deleteAllDoctors = async (req, res) => {
  try {
    await Doctor.deleteMany({});
    res.json({ message: 'All doctors deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// تعديل بيانات دكتور
const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    // تحديث الحقول إذا موجودة في body
    doctor.name = req.body.name || doctor.name;
    doctor.specialization = req.body.specialization || doctor.specialization;
    doctor.email = req.body.email || doctor.email;
    doctor.phone = req.body.phone || doctor.phone;
    doctor.image = req.body.image || doctor.image;

    const updatedDoctor = await doctor.save();
    res.json(updatedDoctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




module.exports = { createDoctors, getDoctors, deleteDoctor, updateDoctor,deleteAllDoctors,getDoctor};
