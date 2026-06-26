import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Progress from '../models/Progress.js';

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });

const cleanUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatarColor: user.avatarColor,
});

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Email already registered' });

  const colors = ['#7c3aed', '#2563eb', '#059669', '#ea580c', '#db2777'];
  const user = await User.create({
    name,
    email,
    password,
    role: 'learner',
    avatarColor: colors[Math.floor(Math.random() * colors.length)],
  });

  await Progress.create({ user: user._id });

  res.status(201).json({
    user: cleanUser(user),
    token: generateToken(user._id),
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const progress = await Progress.findOne({ user: user._id });
  if (!progress) await Progress.create({ user: user._id });

  res.json({
    user: cleanUser(user),
    token: generateToken(user._id),
  });
};

export const me = async (req, res) => {
  res.json({ user: cleanUser(req.user) });
};
