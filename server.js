const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const appointmentRoutes = require('./routes/appointmentRoutes');
const doctorRoutes = require('./routes/doctorRoutes'); // راوتس الدكاترة
const { errorHandler } = require('./middlewares/errorMiddleware');

dotenv.config();
connectDB();

const app = express();

// لتعامل السيرفر مع JSON من الطلبات
app.use(express.json());

// لتقديم الملفات الثابتة (مثل الصور) من مجلد public
app.use('/public', express.static('public'));

// راوتس المواعيد
app.use('/api/appointments', appointmentRoutes);

// راوتس الدكاترة
app.use('/api/doctors', doctorRoutes);

// Middleware للتعامل مع الأخطاء
app.use(errorHandler);

// Middleware لفهم JSON في Body
app.use(express.json());

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
