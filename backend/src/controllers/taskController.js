import DesignTask from '../models/DesignTask.js';

export const getTasks = async (req, res) => {
  const tasks = await DesignTask.find().populate('lesson', 'title slug').sort({ createdAt: -1 });
  res.json(tasks);
};

export const createTask = async (req, res) => {
  const { title, brief, difficulty, lesson } = req.body;
  const task = await DesignTask.create({ title, brief, difficulty, lesson: lesson || undefined });
  res.status(201).json(task);
};

export const submitTask = async (req, res) => {
  const { description, fileUrl } = req.body;
  const task = await DesignTask.findById(req.params.taskId);
  if (!task) return res.status(404).json({ message: 'Task not found' });

  task.submissions.push({ user: req.user._id, description, fileUrl });
  await task.save();

  const populated = await task.populate('submissions.user', 'name email');
  res.status(201).json({ message: 'Design task submitted', task: populated });
};

export const reviewSubmission = async (req, res) => {
  const { taskId, submissionId } = req.params;
  const { score, feedback } = req.body;

  const task = await DesignTask.findById(taskId);
  if (!task) return res.status(404).json({ message: 'Task not found' });

  const submission = task.submissions.id(submissionId);
  if (!submission) return res.status(404).json({ message: 'Submission not found' });

  submission.score = score;
  submission.feedback = feedback;
  submission.status = 'reviewed';
  await task.save();

  res.json({ message: 'Submission reviewed', task });
};
