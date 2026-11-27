const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');

const app = express();
app.use(cors());
app.use(express.json());

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Turns Mongoose/Mongo errors into clean JSON responses
function handleError(res, error) {
  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: Object.values(error.errors).map((e) => e.message).join('. ') });
  }
  if (error.code === 11000) {
    return res.status(409).json({ error: 'That record already exists' });
  }
  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
}

// ================= STUDENTS =================
app.get('/api/students', async (req, res) => {
  try {
    const search = String(req.query.search || '').trim();
    const filter = search
      ? { $or: [{ name: new RegExp(escapeRegex(search), 'i') }, { studentId: new RegExp(escapeRegex(search), 'i') }] }
      : {};
    res.json(await Student.find(filter).sort({ name: 1 }));
  } catch (error) { handleError(res, error); }
});

app.post('/api/students', async (req, res) => {
  try {
    const { name, studentId, phone, zip } = req.body;
    if (!name || !studentId || !phone || !zip) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    if (await Student.findOne({ studentId: String(studentId).trim() })) {
      return res.status(409).json({ error: 'A student with this ID already exists' });
    }
    const student = await Student.create({ name, studentId: String(studentId), phone, zip });
    res.status(201).json(student);
  } catch (error) { handleError(res, error); }
});

app.delete('/api/students/:studentId', async (req, res) => {
  try {
    const student = await Student.findOneAndDelete({ studentId: req.params.studentId });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    const { deletedCount } = await Enrollment.deleteMany({ studentId: req.params.studentId });
    res.json({ message: 'Student deleted', student, enrollmentsRemoved: deletedCount });
  } catch (error) { handleError(res, error); }
});

// ================= COURSES =================
app.get('/api/courses', async (req, res) => {
  try {
    res.json(await Course.find().sort({ courseId: 1 }));
  } catch (error) { handleError(res, error); }
});

app.post('/api/courses', async (req, res) => {
  try {
    const { courseId, name } = req.body;
    if (!courseId || !name) {
      return res.status(400).json({ error: 'Course ID and name are required' });
    }
    if (await Course.findOne({ courseId: String(courseId).trim() })) {
      return res.status(409).json({ error: 'A course with this ID already exists' });
    }
    const course = await Course.create({ courseId, name });
    res.status(201).json(course);
  } catch (error) { handleError(res, error); }
});

app.delete('/api/courses/:courseId', async (req, res) => {
  try {
    const course = await Course.findOneAndDelete({ courseId: req.params.courseId });
    if (!course) return res.status(404).json({ error: 'Course not found' });
    const { deletedCount } = await Enrollment.deleteMany({ courseId: req.params.courseId });
    res.json({ message: 'Course deleted', course, enrollmentsRemoved: deletedCount });
  } catch (error) { handleError(res, error); }
});

// ================= ENROLLMENTS =================
app.post('/api/enrollments', async (req, res) => {
  try {
    const { studentId, courseId } = req.body;
    if (!studentId || !courseId) {
      return res.status(400).json({ error: 'Both a student and a course are required' });
    }
    if (!(await Student.findOne({ studentId }))) return res.status(404).json({ error: 'Student does not exist' });
    if (!(await Course.findOne({ courseId }))) return res.status(404).json({ error: 'Course does not exist' });
    if (await Enrollment.findOne({ studentId, courseId })) {
      return res.status(409).json({ error: 'This student is already enrolled in this course' });
    }
    const enrollment = await Enrollment.create({ studentId, courseId });
    res.status(201).json(enrollment);
  } catch (error) { handleError(res, error); }
});

// Students enrolled in one course: GET /api/enrollments?courseId=CIS 3339
app.get('/api/enrollments', async (req, res) => {
  try {
    const { courseId } = req.query;
    if (!courseId) return res.status(400).json({ error: 'courseId is required' });
    const enrollments = await Enrollment.find({ courseId });
    const students = await Student.find({ studentId: { $in: enrollments.map((e) => e.studentId) } }).sort({ name: 1 });
    res.json(students);
  } catch (error) { handleError(res, error); }
});

app.use('/api', (req, res) => res.status(404).json({ error: 'API route not found' }));

// ================= SERVE VUE PRODUCTION BUILD =================
const DIST = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(DIST));
app.use((req, res, next) => {
  if (req.method !== 'GET') return next();
  res.sendFile(path.join(DIST, 'index.html'), (err) => {
    if (err) res.status(404).send('Frontend not built yet. Run "npm run build" first.');
  });
});

// ================= START =================
const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Promise.all([Student.init(), Course.init(), Enrollment.init()]);
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('Could not connect to MongoDB:', err.message);
    process.exit(1);
  }
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
}

start();
