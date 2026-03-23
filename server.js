const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');   // ✅ ADD THIS

const app = express();
app.use(express.json());
app.use(cors());

// ✅ ADD THIS (serve frontend files)
app.use(express.static(__dirname));

// ─── MongoDB Connection ───────────────────────────────────────────────────────
mongoose.connect('mongodb+srv://admin:admin123@cluster0.phdpufy.mongodb.net/userManagementDB?retryWrites=true&w=majority')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));


// ✅ ADD THIS (home route)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});


// ─── User Schema ──────────────────────────────────────────────────────────────
const userSchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true },
  email:     { type: String, required: true, unique: true, lowercase: true },
  role:      { type: String, enum: ['admin', 'editor', 'viewer'], default: 'viewer' },
  status:    { type: String, enum: ['active', 'inactive'], default: 'active' },
  password:  { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

const User = mongoose.model('User', userSchema);

// ─── Admin Credentials ──────────────────────────────────────────
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';

function basicAuth(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Basic ')) {
    return res.status(401).json({ error: 'Authorization required' });
  }
  const base64 = authHeader.split(' ')[1];
  const [user, pass] = Buffer.from(base64, 'base64').toString().split(':');
  if (user === ADMIN_USER && pass === ADMIN_PASS) return next();
  return res.status(403).json({ error: 'Invalid credentials' });
}

// ─── CRUD Routes ──────────────────────────────────────────────

// CREATE
app.post('/api/users', basicAuth, async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    const { password, ...safeUser } = user.toObject();
    res.status(201).json({ message: 'User created', user: safeUser });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ ALL
app.get('/api/users', basicAuth, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health
app.get('/api/health', (req, res) => res.json({ status: 'OK' }));

app.listen(5000, () => console.log('🚀 Server running on http://localhost:5000'));