import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';

// Import Route Handlers
import authRoutes from './routes/authRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import facultyRoutes from './routes/facultyRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import activityRoutes from './routes/activityRoutes.js';
import certificateRoutes from './routes/certificateRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import opportunityRoutes from './routes/opportunityRoutes.js';
import portfolioRoutes from './routes/portfolioRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

// Import Error Middleware
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Configuration
dotenv.config();
connectDB();

const app = express();

// Path Setup for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Uploaded Files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health Check & Root API Route
app.get('/api/v1', (req, res) => {
  res.json({
    success: true,
    message: 'Smart Student Hub API Server is running smoothly 🚀',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// API Routes Mounting
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/student', studentRoutes);
app.use('/api/v1/students', studentRoutes);
app.use('/api/v1/faculty', facultyRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/admin/reports', reportRoutes);
app.use('/api/v1/reports', reportRoutes);
app.use('/api/v1/activities', activityRoutes);
app.use('/api/v1/certificates', certificateRoutes);
app.use('/api/v1/notifications', notificationRoutes);
app.use('/api/v1/opportunities', opportunityRoutes);
app.use('/api/v1/portfolio', portfolioRoutes);
app.use('/api/v1/ai', aiRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
  ======================================================
  🎓 Smart Student Hub - Backend Server Active 🚀
  ======================================================
  📡 Server Listening on Port: ${PORT}
  🔗 API Base URL: http://localhost:${PORT}/api/v1
  ⚙️ Environment: ${process.env.NODE_ENV || 'development'}
  ======================================================
  `);
});
