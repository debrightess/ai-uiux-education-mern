import Lesson from '../models/Lesson.js';
import Progress from '../models/Progress.js';

const knowledgeBase = [
  {
    keys: ['wireframe', 'wireframing'],
    answer: 'A wireframe is a simple layout sketch of a screen. It focuses on structure, content placement, navigation, and user flow before colors and detailed visuals are added.',
  },
  {
    keys: ['prototype', 'prototyping'],
    answer: 'A prototype is an interactive sample of a product. It allows designers to test how users move between screens before developers build the final system.',
  },
  {
    keys: ['user research', 'research'],
    answer: 'User research helps designers understand user needs, behaviours, frustrations, and goals. Common methods include interviews, questionnaires, observation, and usability testing.',
  },
  {
    keys: ['accessibility', 'inclusive'],
    answer: 'Accessibility means designing products that people with different abilities can use. Good practices include readable text, strong contrast, keyboard support, labels, and clear error messages.',
  },
  {
    keys: ['ui', 'interface'],
    answer: 'UI design focuses on the visual and interactive parts of a product: layout, colours, typography, spacing, icons, buttons, forms, and visual consistency.',
  },
  {
    keys: ['ux', 'experience'],
    answer: 'UX design focuses on the overall user experience: how useful, usable, simple, accessible, and satisfying the product feels to users.',
  },
  {
    keys: ['color', 'colour', 'palette'],
    answer: 'A good UI colour palette should support readability, brand identity, hierarchy, and accessibility. Use one primary colour, one accent colour, neutral backgrounds, and enough contrast.',
  },
  {
    keys: ['typography', 'font'],
    answer: 'Typography affects readability and hierarchy. Use readable fonts, consistent sizes, clear headings, comfortable line height, and avoid too many font families.',
  },
  {
    keys: ['usability', 'testing'],
    answer: 'Usability testing checks whether real users can complete tasks easily. It reveals confusing labels, poor navigation, unclear buttons, and unnecessary steps.',
  },
];

export const askAssistant = async (req, res) => {
  const { question } = req.body;
  if (!question) return res.status(400).json({ message: 'Question is required' });

  const lower = question.toLowerCase();
  const match = knowledgeBase.find((item) => item.keys.some((key) => lower.includes(key)));

  const answer = match
    ? match.answer
    : 'For UI/UX beginners, start by identifying the user problem, sketching a simple layout, creating a wireframe, testing the flow, then improving the visual design with good spacing, contrast, and clear labels.';

  res.json({
    question,
    answer,
    tip: 'Practical task: redesign one screen you use daily and explain how your changes improve usability.',
  });
};

export const getRecommendations = async (req, res) => {
  const lessons = await Lesson.find({ published: true }).sort({ order: 1 });
  const progress = await Progress.findOne({ user: req.user._id });

  if (!progress) {
    return res.json({
      recommendation: lessons[0] || null,
      reason: 'Start with the first beginner lesson to build your foundation.',
    });
  }

  const completed = new Set(progress.completedLessons.map((id) => String(id)));
  const lowScore = progress.quizScores.slice().reverse().find((score) => score.percentage < 60);

  if (lowScore) {
    const lesson = lessons.find((l) => String(l._id) === String(lowScore.lesson));
    return res.json({
      recommendation: lesson || lessons.find((l) => !completed.has(String(l._id))) || lessons[0],
      reason: 'This lesson is recommended because your recent quiz score shows that you may need more practice in this area.',
    });
  }

  const nextLesson = lessons.find((lesson) => !completed.has(String(lesson._id))) || lessons[lessons.length - 1];
  res.json({
    recommendation: nextLesson,
    reason: nextLesson
      ? 'This is the next best lesson based on your completed lessons.'
      : 'You have completed the available lessons. Review previous quizzes and attempt a design task.',
  });
};
