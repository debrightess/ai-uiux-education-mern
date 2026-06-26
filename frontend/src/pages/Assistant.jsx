import { useState } from 'react';
import { Bot, Send, Sparkles } from 'lucide-react';
import api from '../api/axios.js';

const suggestions = ['What is UX design?', 'Explain wireframing', 'How do I choose colours?', 'What is accessibility?', 'How do prototypes work?'];

export default function Assistant() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I am your UI/UX learning assistant. Ask me about UI, UX, wireframes, prototypes, user research, typography, colour, usability, or accessibility.' },
  ]);
  const [loading, setLoading] = useState(false);

  const ask = async (q = question) => {
    if (!q.trim()) return;
    setLoading(true);
    setQuestion('');
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    try {
      const res = await api.post('/ai/assistant', { question: q });
      setMessages((prev) => [...prev, { role: 'assistant', text: `${res.data.answer}\n\n${res.data.tip}` }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'assistant', text: 'Sorry, I could not answer right now. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 shadow-soft backdrop-blur-xl">
        <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-950 p-5 text-white">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10"><Bot /></div>
          <div>
            <h1 className="text-xl font-black">AI Learning Assistant</h1>
            <p className="text-sm text-slate-300">Beginner-friendly UI/UX explanations</p>
          </div>
        </div>
        <div className="max-h-[62vh] min-h-[52vh] space-y-4 overflow-y-auto p-5">
          {messages.map((m, index) => (
            <div key={index} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] whitespace-pre-line rounded-3xl px-5 py-4 text-sm leading-6 ${m.role === 'user' ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && <div className="rounded-3xl bg-slate-100 px-5 py-4 text-sm font-semibold text-slate-500">Thinking...</div>}
        </div>
        <div className="border-t border-slate-100 p-4">
          <div className="flex gap-3">
            <input value={question} onChange={(e) => setQuestion(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && ask()} placeholder="Ask a UI/UX question..." className="input" />
            <button onClick={() => ask()} className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-600 text-white"><Send size={18} /></button>
          </div>
        </div>
      </section>

      <aside className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur-xl">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-700"><Sparkles /></div>
        <h2 className="mt-4 text-2xl font-black">Try these prompts</h2>
        <div className="mt-5 space-y-3">
          {suggestions.map((item) => (
            <button key={item} onClick={() => ask(item)} className="w-full rounded-2xl bg-slate-100 px-4 py-3 text-left text-sm font-bold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700">{item}</button>
          ))}
        </div>
      </aside>
    </div>
  );
}
