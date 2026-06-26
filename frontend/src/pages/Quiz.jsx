import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios.js';

export default function Quiz() {
  const { lessonId } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    api.get(`/quizzes/lesson/${lessonId}`).then((res) => setQuiz(res.data));
  }, [lessonId]);

  const submit = async (e) => {
    e.preventDefault();
    const res = await api.post(`/quizzes/${quiz._id}/submit`, { answers });
    setResult(res.data);
  };

  if (!quiz) return <div className="rounded-3xl bg-white/80 p-8 font-bold">Loading quiz...</div>;

  if (result) {
    return (
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-soft backdrop-blur-xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-700">Quiz Result</p>
        <h1 className="mt-3 text-5xl font-black">{result.percentage}%</h1>
        <p className="mt-2 text-slate-600">You scored {result.score} out of {result.total}. {result.passed ? 'Great job!' : 'Review the lesson and try again.'}</p>
        <div className="mt-6 space-y-3">
          {result.results.map((item, index) => (
            <div key={index} className={`rounded-2xl p-4 ${item.correct ? 'bg-emerald-50' : 'bg-rose-50'}`}>
              <p className="font-bold">{index + 1}. {item.question}</p>
              <p className="mt-2 text-sm text-slate-600">{item.explanation}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex gap-3">
          <Link to={`/lessons/${result.lesson.slug}`} className="rounded-2xl bg-slate-100 px-5 py-3 font-bold text-slate-700">Back to Lesson</Link>
          <Link to="/progress" className="rounded-2xl bg-violet-600 px-5 py-3 font-bold text-white">View Progress</Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-4xl">
      <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-soft">
        <p className="text-sm font-bold text-violet-200">Assessment</p>
        <h1 className="mt-2 text-4xl font-black">{quiz.title}</h1>
        <p className="mt-2 text-slate-300">Choose the best answer for each question.</p>
      </div>

      <div className="mt-6 space-y-5">
        {quiz.questions.map((q, qIndex) => (
          <div key={q._id} className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur-xl">
            <h2 className="text-lg font-black">{qIndex + 1}. {q.question}</h2>
            <div className="mt-4 grid gap-3">
              {q.options.map((option, optionIndex) => (
                <label key={option} className={`cursor-pointer rounded-2xl border p-4 font-semibold transition ${answers[qIndex] === optionIndex ? 'border-violet-500 bg-violet-50 text-violet-800' : 'border-slate-200 bg-white text-slate-700 hover:border-violet-200'}`}>
                  <input type="radio" name={`q-${qIndex}`} value={optionIndex} className="mr-3" onChange={() => setAnswers({ ...answers, [qIndex]: optionIndex })} required />
                  {option}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button className="mt-6 rounded-2xl bg-violet-600 px-7 py-4 font-bold text-white shadow-lg shadow-violet-200 hover:bg-violet-700">Submit Quiz</button>
    </form>
  );
}
