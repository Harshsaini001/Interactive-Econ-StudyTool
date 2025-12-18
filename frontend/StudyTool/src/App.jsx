import React from 'react';
import VideoSection from './components/VideoSection';
import ChatSection from './components/ChatSection';
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>Interactive Economics Study Tool (Inspired by NotebookLM)</h1>
        <p>Learn with AI dialogue and video summaries!</p>
      </header>
      <VideoSection />
      <ChatSection />
    </div>
  );
}

export default App;