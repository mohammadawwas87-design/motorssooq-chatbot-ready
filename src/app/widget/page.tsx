'use client';
import { useState } from 'react';

export default function Widget() {
  const [msg, setMsg] = useState('');
  const [reply, setReply] = useState('');

  async function send() {
    const res = await fetch('/api/chatbot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: msg })
    });
    const data = await res.json();
    setReply(data.reply);
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>MotorsSooq Chatbot</h2>
      <input value={msg} onChange={e => setMsg(e.target.value)} />
      <button onClick={send}>إرسال</button>
      <p>{reply}</p>
    </div>
  );
}
