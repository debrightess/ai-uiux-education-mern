import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  category: { type: String, required: true },
  level: { type: String, enum: ['Beginner', 'Intermediate'], default: 'Beginner' },
  duration: { type: String, default: '15 mins' },
  summary: { type: String, required: true },
  content: { type: String, required: true },
  outcomes: [{ type: String }],
  order: { type: Number, default: 1 },
  published: { type: Boolean, default: true },
  accent: { type: String, default: 'from-violet-500 to-indigo-600' },
}, { timestamps: true });

const Lesson = mongoose.model('Lesson', lessonSchema);
export default Lesson;
