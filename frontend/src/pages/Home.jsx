import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, ClipboardCheck, Layers3, LineChart, Sparkles } from 'lucide-react';

const features = [
  { title: 'Beginner Lessons', text: 'Learn UI/UX foundations, research, wireframing, prototyping, usability, and accessibility.', icon: Layers3 },
  { title: 'AI Learning Assistant', text: 'Ask beginner UI/UX questions and receive simple explanations and design tips.', icon: Bot },
  { title: 'Quizzes & Tasks', text: 'Attempt quizzes, submit design tasks, and get structured feedback.', icon: ClipboardCheck },
  { title: 'Progress Tracking', text: 'Track completed lessons, quiz scores, points, recommendations, and learning growth.', icon: LineChart },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-mesh text-slate-950">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3 font-black">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-950 text-white"><Sparkles /></div>
          UI/UX AI Academy
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="rounded-full px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-white">Login</Link>
          <Link to="/register" className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white shadow-soft">Get Started</Link>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/70 px-4 py-2 text-sm font-bold text-violet-700 shadow-sm backdrop-blur">
            <Bot size={17} /> AI-powered beginner UI/UX learning
          </div>
          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Build strong UI/UX design skills with lessons, quizzes and smart guidance.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            A modern MERN stack education platform designed for beginners learning User Interface and User Experience design.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/register" className="group inline-flex items-center gap-2 rounded-full bg-violet-600 px-7 py-4 font-bold text-white shadow-xl shadow-violet-200 transition hover:bg-violet-700">
              Start Learning <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
            <Link to="/login" className="rounded-full border border-slate-200 bg-white px-7 py-4 font-bold text-slate-800 shadow-soft">Login as Admin/Learner</Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-violet-400/20 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-soft backdrop-blur-xl">
            <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
              <p className="text-sm font-bold text-violet-200">Today's UI/UX Path</p>
              <h2 className="mt-2 text-2xl font-black">Wireframing and Layout</h2>
              <div className="mt-6 grid gap-3">
                {['Read lesson', 'Ask AI assistant', 'Attempt quiz', 'Submit design task'].map((item, index) => (
                  <div key={item} className="flex items-center justify-between rounded-2xl bg-white/10 p-4">
                    <span className="font-semibold">{item}</span>
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-sm font-black text-slate-950">{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {['72% progress', '5 lessons', 'AI tips'].map((item) => (
                <div key={item} className="rounded-2xl bg-slate-100 p-4 text-center text-sm font-black text-slate-700">{item}</div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-6 pb-16 md:grid-cols-2 lg:grid-cols-4">
        {features.map(({ title, text, icon: Icon }) => (
          <div key={title} className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-soft backdrop-blur-xl">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-700"><Icon /></div>
            <h3 className="mt-5 text-lg font-black">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
