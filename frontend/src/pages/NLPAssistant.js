import React, { useState, useRef, useEffect } from 'react';
import { sendAssistantMessage } from '../api/api';

const SUGGESTED = [
  'Am I eligible for a loan?',
  'What is my credit score?',
  'How much did I save this month?',
  'How can I improve my financial health?',
];

export default function NLPAssistant() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi! I'm your RUPEE assistant. Ask me about your credit score, loan eligibility, or savings." },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async (text) => {
    const message = text ?? input;
    if (!message.trim()) return;
    setMessages((prev) => [...prev, { role: 'user', text: message }]);
    setInput('');
    setLoading(true);
    try {
      const { data } = await sendAssistantMessage(message);
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'assistant', text: 'Sorry, something went wrong. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page assistant-page">
      <h2>NLP Financial Assistant</h2>
      <div className="chat-window">
        {messages.map((m, i) => (
          <div key={i} className={`chat-bubble ${m.role}`}>{m.text}</div>
        ))}
        {loading && <div className="chat-bubble assistant">Thinking...</div>}
        <div ref={endRef} />
      </div>

      <div className="suggested-queries">
        {SUGGESTED.map((q) => (
          <button key={q} className="chip" onClick={() => send(q)}>{q}</button>
        ))}
      </div>

      <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
        />
        <button type="submit" className="btn btn-primary">Send</button>
      </form>
    </div>
  );
}
