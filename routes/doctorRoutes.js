const express = require('express');
const router = express.Router();
const { createDoctors, getDoctors, deleteDoctor,updateDoctor,deleteAllDoctors} = require('../controllers/doctorController');

// POST لإضافة  دكتور
router.post('/', createDoctors);

// GET لجلب كل الدكاترة
router.get('/', getDoctors);

// GET لجلب دكتور واحد 
router.get('/:id', getDoctors);

// DELETE لحذف دكتور واحد
router.delete('/:id', deleteDoctor);

// Delete لحذف كل الدكاترة
router.delete('/', deleteAllDoctors);

// تعديل بيانات دكتور
router.put('/:id', updateDoctor);

module.exports = router;
