import Lesson from '../models/Lesson.js';
import Quiz from '../models/Quiz.js';
import Progress from '../models/Progress.js';

export const getLessons = async (req, res) => {
  const lessons = await Lesson.find({ published: true }).sort({ order: 1 });
  res.json(lessons);
};

export const getLessonBySlug = async (req, res) => {
  const lesson = await Lesson.findOne({ slug: req.params.slug, published: true });
  if (!lesson) return res.status(404).json({ message: 'Lesson not found' });

  const quiz = await Quiz.findOne({ lesson: lesson._id }).select('_id title questions.question');
  res.json({ lesson, quiz });
};

export const completeLesson = async (req, res) => {
  const lesson = await Lesson.findById(req.params.lessonId);
  if (!lesson) return res.status(404).json({ message: 'Lesson not found' });

  const progress = await Progress.findOneAndUpdate(
    { user: req.user._id },
    {
      $addToSet: { completedLessons: lesson._id },
      $inc: { totalPoints: 15, streak: 1 },
      $set: { lastActiveAt: new Date() },
    },
    { upsert: true, new: true }
  ).populate('completedLessons');

  res.json({ message: 'Lesson marked as completed', progress });
};
