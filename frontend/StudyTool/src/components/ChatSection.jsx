import React, { useState } from 'react';

function ChatSection() {
  const [question, setQuestion] = useState('');
  const [chat, setChat] = useState([]);
  const [lastResponse, setLastResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const askQuestion = async () => {
    if (!question.trim()) return;
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });
      const data = await response.json();
      setLastResponse(data.response);
      setChat(prev => [...prev, { type: 'student', text: question }, { type: 'teacher', text: data.response }]);
      setQuestion('');
    } catch (error) {
      setChat(prev => [...prev, { type: 'student', text: question }, { type: 'teacher', text: 'Error: Check connection.' }]);
    } finally {
      setLoading(false);
    }
  };

  const startListening = () => {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript);
      askQuestion();
    };
    recognition.start();
  };

  const speakResponse = () => {
    if (lastResponse) {
      const utterance = new SpeechSynthesisUtterance(lastResponse);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="section">
      <h2>Audio Two-Person Dialogue Mode (Teacher-Student)</h2>
      <p>Ask questions via text or speech. AI responds as teacher!</p>
      <div id="chat">
        {chat.map((msg, idx) => (
          <p key={idx}><strong>{msg.type === 'student' ? 'You' : 'Teacher'}:</strong> {msg.text}</p>
        ))}
        {loading && <p><em>Teacher is thinking...</em></p>}
      </div>
      <input 
        type="text" 
        value={question} 
        onChange={(e) => setQuestion(e.target.value)} 
        placeholder="Ask a question..." 
        disabled={loading}
      />
      <button onClick={askQuestion} disabled={loading}>Ask (Text)</button>
      <button onClick={startListening} disabled={loading}>Speak Question</button>
      <button onClick={speakResponse} disabled={!lastResponse}>Speak Response</button>
    </div>
  );
}

export default ChatSection;