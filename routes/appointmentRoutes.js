const express = require('express');
const router = express.Router();
const { createAppointment, getAppointments,deleteAllAppointments ,deleteAppointment} = require('../controllers/appointmentController');

router.post('/:doctorId', createAppointment);
router.get('/', getAppointments);
router.delete('/', deleteAllAppointments);
router.delete('/:appointmentId', deleteAppointment);


module.exports = router;

