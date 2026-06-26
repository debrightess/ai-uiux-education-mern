import mongoose from 'mongoose';

const quizScoreSchema = new mongoose.Schema({
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz' },
  lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
  score: Number,
  total: Number,
  percentage: Number,
  date: { type: Date, default: Date.now },
});

const progressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  completedLessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
  quizScores: [quizScoreSchema],
  totalPoints: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  lastActiveAt: { type: Date, default: Date.now },
}, { timestamps: true });

const Progress = mongoose.model('Progress', progressSchema);
export default Progress;
