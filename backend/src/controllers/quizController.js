import Quiz from '../models/Quiz.js';
import Progress from '../models/Progress.js';

export const getQuizByLesson = async (req, res) => {
  const quiz = await Quiz.findOne({ lesson: req.params.lessonId }).populate('lesson', 'title slug');
  if (!quiz) return res.status(404).json({ message: 'Quiz not found for this lesson' });

  const safeQuiz = {
    _id: quiz._id,
    lesson: quiz.lesson,
    title: quiz.title,
    questions: quiz.questions.map((q) => ({
      _id: q._id,
      question: q.question,
      options: q.options,
    })),
  };

  res.json(safeQuiz);
};

export const submitQuiz = async (req, res) => {
  const { answers } = req.body;
  const quiz = await Quiz.findById(req.params.quizId).populate('lesson', 'title slug');
  if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

  let score = 0;
  const results = quiz.questions.map((q, index) => {
    const selectedIndex = Number(answers?.[index]);
    const correct = selectedIndex === q.correctIndex;
    if (correct) score += 1;
    return {
      question: q.question,
      selectedIndex,
      correctIndex: q.correctIndex,
      correct,
      explanation: q.explanation,
    };
  });

  const total = quiz.questions.length;
  const percentage = Math.round((score / total) * 100);

  const progress = await Progress.findOneAndUpdate(
    { user: req.user._id },
    {
      $push: { quizScores: { quiz: quiz._id, lesson: quiz.lesson._id, score, total, percentage } },
      $inc: { totalPoints: score * 10 },
      $set: { lastActiveAt: new Date() },
    },
    { upsert: true, new: true }
  );

  res.json({
    message: 'Quiz submitted',
    score,
    total,
    percentage,
    passed: percentage >= 60,
    lesson: quiz.lesson,
    results,
    progress,
  });
};
