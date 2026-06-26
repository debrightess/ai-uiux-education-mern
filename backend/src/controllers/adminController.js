import User from '../models/User.js';
import Lesson from '../models/Lesson.js';
import Quiz from '../models/Quiz.js';
import Progress from '../models/Progress.js';
import DesignTask from '../models/DesignTask.js';

export const getAdminStats = async (req, res) => {
  const [users, lessons, quizzes, tasks, progress] = await Promise.all([
    User.countDocuments({ role: 'learner' }),
    Lesson.countDocuments(),
    Quiz.countDocuments(),
    DesignTask.countDocuments(),
    Progress.find().populate('user', 'name email'),
  ]);

  const submissions = await DesignTask.aggregate([
    { $project: { count: { $size: '$submissions' } } },
    { $group: { _id: null, total: { $sum: '$count' } } },
  ]);

  res.json({
    users,
    lessons,
    quizzes,
    tasks,
    submissions: submissions[0]?.total || 0,
    progress,
  });
};

export const getUsers = async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users);
};

export const createLesson = async (req, res) => {
  const lesson = await Lesson.create(req.body);
  res.status(201).json(lesson);
};

export const updateLesson = async (req, res) => {
  const lesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
  res.json(lesson);
};

export const deleteLesson = async (req, res) => {
  const lesson = await Lesson.findByIdAndDelete(req.params.id);
  if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
  res.json({ message: 'Lesson deleted' });
};

export const createQuiz = async (req, res) => {
  const quiz = await Quiz.create(req.body);
  res.status(201).json(quiz);
};

export const getSubmissions = async (req, res) => {
  const tasks = await DesignTask.find()
    .populate('lesson', 'title slug')
    .populate('submissions.user', 'name email')
    .sort({ createdAt: -1 });
  res.json(tasks);
};
