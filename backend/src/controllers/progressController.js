import Progress from '../models/Progress.js';
import Lesson from '../models/Lesson.js';

export const getMyProgress = async (req, res) => {
  const lessons = await Lesson.find({ published: true }).sort({ order: 1 });
  const progress = await Progress.findOne({ user: req.user._id })
    .populate('completedLessons', 'title slug category')
    .populate('quizScores.lesson', 'title slug category')
    .populate('quizScores.quiz', 'title');

  const completedCount = progress?.completedLessons?.length || 0;
  const lessonCompletion = lessons.length ? Math.round((completedCount / lessons.length) * 100) : 0;

  const latestScores = progress?.quizScores?.slice(-5).reverse() || [];
  const averageQuiz = progress?.quizScores?.length
    ? Math.round(progress.quizScores.reduce((sum, item) => sum + item.percentage, 0) / progress.quizScores.length)
    : 0;

  const nextLesson = lessons.find((lesson) => !progress?.completedLessons?.some((l) => String(l._id) === String(lesson._id))) || null;

  res.json({
    lessonsTotal: lessons.length,
    completedCount,
    lessonCompletion,
    averageQuiz,
    nextLesson,
    totalPoints: progress?.totalPoints || 0,
    streak: progress?.streak || 0,
    completedLessons: progress?.completedLessons || [],
    latestScores,
  });
};
