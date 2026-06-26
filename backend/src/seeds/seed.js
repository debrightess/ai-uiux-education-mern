import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Lesson from '../models/Lesson.js';
import Quiz from '../models/Quiz.js';
import Progress from '../models/Progress.js';
import DesignTask from '../models/DesignTask.js';

dotenv.config();
await connectDB();

await Promise.all([
  User.deleteMany(),
  Lesson.deleteMany(),
  Quiz.deleteMany(),
  Progress.deleteMany(),
  DesignTask.deleteMany(),
]);

const admin = await User.create({
  name: 'Admin User',
  email: 'admin@uiuxai.com',
  password: 'Admin12345',
  role: 'admin',
  avatarColor: '#111827',
});

const learner = await User.create({
  name: 'Demo Learner',
  email: 'learner@uiuxai.com',
  password: 'Learner12345',
  role: 'learner',
  avatarColor: '#7c3aed',
});
await Progress.create({ user: learner._id });
await Progress.create({ user: admin._id });

const lessons = await Lesson.insertMany([
  {
    title: 'Introduction to UI/UX Design',
    slug: 'introduction-to-ui-ux-design',
    category: 'Foundations',
    duration: '18 mins',
    order: 1,
    accent: 'from-violet-500 to-indigo-600',
    summary: 'Understand the difference between User Interface and User Experience design.',
    outcomes: ['Define UI and UX', 'Explain how UI and UX work together', 'Identify good and bad user experiences'],
    content: `UI/UX design is the process of creating digital products that are useful, easy to use, and visually clear. UI means User Interface. It focuses on what users see and touch, including buttons, forms, icons, colours, typography, spacing, and layout. UX means User Experience. It focuses on how users feel while using a product and how easily they can complete their goals.

A good UI may look attractive, but without good UX, users may still become confused. A good UX may solve the user problem, but without good UI, the product may look unprofessional. A successful digital product combines both.

For example, in an education app, UI controls the appearance of the lesson cards, buttons, dashboard, and quiz forms. UX controls how easily a learner can register, find lessons, ask the assistant questions, complete quizzes, and track progress.`,
  },
  {
    title: 'User Research Basics',
    slug: 'user-research-basics',
    category: 'Research',
    duration: '20 mins',
    order: 2,
    accent: 'from-sky-500 to-cyan-500',
    summary: 'Learn how designers understand users before building interfaces.',
    outcomes: ['Explain user research', 'List beginner research methods', 'Write simple user needs'],
    content: `User research helps designers understand the people who will use a product. It reduces guesswork by collecting evidence from real users. Research can reveal user goals, frustrations, habits, technical skills, and expectations.

Beginner-friendly research methods include interviews, questionnaires, observation, competitor analysis, and usability testing. Before designing a screen, ask: Who is the user? What task are they trying to complete? What problem are they facing? What would make the task easier?

A good UI/UX designer does not design only for personal taste. The designer uses research to make decisions that support users.`,
  },
  {
    title: 'Wireframing and Layout',
    slug: 'wireframing-and-layout',
    category: 'Design Process',
    duration: '22 mins',
    order: 3,
    accent: 'from-emerald-500 to-teal-600',
    summary: 'Create simple screen structures before adding visual design.',
    outcomes: ['Define wireframes', 'Apply layout hierarchy', 'Use spacing and grouping'],
    content: `A wireframe is a simple sketch or low-detail plan of a digital screen. It shows where content, buttons, images, menus, and forms will appear. Wireframes help designers focus on structure before colours and images are added.

Good layout uses hierarchy. Important information should stand out first. Related items should be grouped together. Spacing should make the screen easy to scan. Alignment makes the interface look organised.

When wireframing, avoid spending too much time on decoration. First solve the user flow: What should the user see first? What action should they take? What happens after that action?`,
  },
  {
    title: 'Prototyping for Beginners',
    slug: 'prototyping-for-beginners',
    category: 'Design Process',
    duration: '19 mins',
    order: 4,
    accent: 'from-orange-500 to-rose-500',
    summary: 'Understand how prototypes simulate real product interactions.',
    outcomes: ['Explain prototyping', 'Describe user flows', 'Prepare screens for testing'],
    content: `A prototype is an interactive model of a product. It allows users and stakeholders to click through screens before development begins. Prototypes can be low fidelity or high fidelity.

A low-fidelity prototype may be made with paper sketches. A high-fidelity prototype may look close to the final product. The purpose is to test navigation, layout, and interaction.

For a UI/UX learning platform, a prototype may connect the dashboard to lessons, quizzes, assistant, task submission, and progress pages. This helps confirm whether the learning journey feels simple.`,
  },
  {
    title: 'Accessibility and Usability',
    slug: 'accessibility-and-usability',
    category: 'Quality',
    duration: '24 mins',
    order: 5,
    accent: 'from-fuchsia-500 to-pink-600',
    summary: 'Make digital products easier for more people to use.',
    outcomes: ['Define accessibility', 'Identify usability problems', 'Improve readability and contrast'],
    content: `Accessibility means designing products that can be used by people with different abilities. This includes people with visual, hearing, motor, or cognitive difficulties. Accessibility is not only for a small group; it often improves the experience for everyone.

Usability means how easily users can complete tasks. A usable product is clear, efficient, forgiving, and satisfying. Common usability problems include confusing navigation, unclear buttons, poor contrast, small text, too many steps, and bad error messages.

To improve accessibility and usability, use readable font sizes, strong colour contrast, descriptive labels, simple navigation, visible feedback, and clear instructions.`,
  },
]);

const quizData = [
  {
    lesson: lessons[0]._id,
    title: 'UI/UX Foundations Quiz',
    questions: [
      { question: 'What does UI mainly focus on?', options: ['Database design', 'Visual and interactive interface elements', 'Network speed', 'Server hosting'], correctIndex: 1, explanation: 'UI focuses on what users see and interact with.' },
      { question: 'What does UX mainly focus on?', options: ['The overall user experience', 'Only the logo', 'Only colours', 'Only coding'], correctIndex: 0, explanation: 'UX is about the usefulness, ease, and satisfaction of the product experience.' },
      { question: 'Which option best describes a good product?', options: ['Beautiful but confusing', 'Useful and easy to use', 'Full of many buttons', 'Hard to navigate'], correctIndex: 1, explanation: 'A good product solves user problems and remains easy to use.' },
    ],
  },
  {
    lesson: lessons[1]._id,
    title: 'User Research Quiz',
    questions: [
      { question: 'Why is user research important?', options: ['To guess user needs', 'To understand real users', 'To avoid testing', 'To choose random colours'], correctIndex: 1, explanation: 'Research helps designers make evidence-based decisions.' },
      { question: 'Which is a user research method?', options: ['Interview', 'Guessing', 'Ignoring feedback', 'Only decoration'], correctIndex: 0, explanation: 'Interviews help collect information from users.' },
      { question: 'A designer should first ask:', options: ['What animation looks coolest?', 'Who is the user and what problem do they have?', 'How many pages can I add?', 'Which button is largest?'], correctIndex: 1, explanation: 'Design starts with understanding users and their goals.' },
    ],
  },
  {
    lesson: lessons[2]._id,
    title: 'Wireframing Quiz',
    questions: [
      { question: 'A wireframe is best described as:', options: ['A final coded app', 'A simple screen structure plan', 'A database table', 'A finished logo'], correctIndex: 1, explanation: 'Wireframes show structure before detailed visual design.' },
      { question: 'Good layout depends heavily on:', options: ['Random placement', 'Hierarchy, spacing, grouping, and alignment', 'Too many colours', 'Hidden buttons'], correctIndex: 1, explanation: 'These principles make a layout clear and organised.' },
      { question: 'At wireframe stage, designers should focus mainly on:', options: ['Decoration', 'User flow and structure', 'Marketing slogans only', 'Animations'], correctIndex: 1, explanation: 'Wireframes solve the structure and flow first.' },
    ],
  },
  {
    lesson: lessons[3]._id,
    title: 'Prototyping Quiz',
    questions: [
      { question: 'What is a prototype?', options: ['An interactive model of a product', 'Only a written report', 'A server error', 'A colour palette'], correctIndex: 0, explanation: 'A prototype simulates how a product works before full development.' },
      { question: 'Why do designers create prototypes?', options: ['To test navigation and interaction', 'To delete user research', 'To avoid feedback', 'To replace all coding forever'], correctIndex: 0, explanation: 'Prototypes help test flows before building the final product.' },
      { question: 'A low-fidelity prototype can be:', options: ['A paper sketch', 'A finished backend', 'A hosted database', 'A payment gateway'], correctIndex: 0, explanation: 'Low-fidelity prototypes can be simple sketches.' },
    ],
  },
  {
    lesson: lessons[4]._id,
    title: 'Accessibility Quiz',
    questions: [
      { question: 'Accessibility means:', options: ['Designing only for experts', 'Designing for people with different abilities', 'Using tiny text', 'Hiding important buttons'], correctIndex: 1, explanation: 'Accessible products can be used by more people.' },
      { question: 'Which improves readability?', options: ['Low contrast text', 'Readable font size and strong contrast', 'Random layouts', 'Unlabelled icons'], correctIndex: 1, explanation: 'Readable text and contrast make interfaces easier to use.' },
      { question: 'A usability problem is:', options: ['Clear navigation', 'Confusing buttons', 'Helpful feedback', 'Readable instructions'], correctIndex: 1, explanation: 'Confusing buttons make tasks harder for users.' },
    ],
  },
];

await Quiz.insertMany(quizData);

await DesignTask.insertMany([
  {
    title: 'Redesign a Login Screen',
    difficulty: 'Easy',
    lesson: lessons[0]._id,
    brief: 'Create a simple mobile login screen for a UI/UX education app. Include email, password, login button, forgot password link, and register link. Explain your spacing, colour, and usability choices.',
  },
  {
    title: 'Create a Wireframe for a Lesson Page',
    difficulty: 'Medium',
    lesson: lessons[2]._id,
    brief: 'Sketch or describe a lesson page wireframe. Include title, lesson content, progress indicator, quiz button, and AI assistant shortcut. Explain how the layout supports learning.',
  },
  {
    title: 'Improve Accessibility of a Dashboard',
    difficulty: 'Challenging',
    lesson: lessons[4]._id,
    brief: 'Choose a dashboard screen and explain five accessibility improvements, including contrast, text size, labels, and feedback messages.',
  },
]);

console.log('Database seeded successfully');
console.log('Admin: admin@uiuxai.com / Admin12345');
console.log('Learner: learner@uiuxai.com / Learner12345');
await mongoose.connection.close();
