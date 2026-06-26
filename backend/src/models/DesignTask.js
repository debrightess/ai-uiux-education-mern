import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  description: { type: String, required: true },
  fileUrl: { type: String, default: '' },
  score: { type: Number, default: null },
  feedback: { type: String, default: '' },
  status: { type: String, enum: ['submitted', 'reviewed'], default: 'submitted' },
  submittedAt: { type: Date, default: Date.now },
});

const designTaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  brief: { type: String, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Challenging'], default: 'Easy' },
  lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
  submissions: [submissionSchema],
}, { timestamps: true });

const DesignTask = mongoose.model('DesignTask', designTaskSchema);
export default DesignTask;
