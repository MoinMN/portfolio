import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import fileUpload from "express-fileupload";

const app = express();
const PORT = process.env.PORT || 4518;

dotenv.config();
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload({ limits: { fileSize: 5 * 1024 * 1024 } })); // 5MB limit

// database connection here 
import connectDB from './config/MongoDB.js';
connectDB();

// routes import 
import AuthRoute from './routes/auth.route.js';
import AboutMeRoute from './routes/aboutme.route.js';
import ServiceRoute from './routes/service.route.js';
import SkillRoute from './routes/skill.route.js';
import ProjectRoute from './routes/project.route.js';
import TestimonialRoute from './routes/testimonial.route.js';
import ContactRoute from './routes/contact.route.js';

// use routes 
app.use('/api/auth', AuthRoute);
app.use('/api/aboutme', AboutMeRoute);
app.use('/api/service', ServiceRoute);
app.use('/api/skill', SkillRoute);
app.use('/api/project', ProjectRoute);
app.use('/api/testimonial', TestimonialRoute);
app.use('/api/contact', ContactRoute);


app.listen(PORT, () => console.log(`Backend Running http://localhost:${PORT}`))