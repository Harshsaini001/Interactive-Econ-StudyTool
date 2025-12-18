import React, { useState } from 'react';

function VideoSection() {
  const [summaries, setSummaries] = useState({});
  const [loading, setLoading] = useState({});

  const loadSummary = async (videoId, key) => {
    setLoading(prev => ({ ...prev, [key]: true }));
    try {
      const response = await fetch(`http://localhost:5000/video_summary/${videoId}`);
      const data = await response.json();
      setSummaries(prev => ({ ...prev, [key]: data.summary }));
    } catch (error) {
      setSummaries(prev => ({ ...prev, [key]: 'Error loading summary.' }));
    } finally {
      setLoading(prev => ({ ...prev, [key]: false }));
    }
  };

  return (
    <div className="section">
      <h2>Video Summaries (Visualized Concepts & Exam Tips)</h2>
      <div className="video-container">
        <iframe src="https://www.youtube.com/embed/Ec19ljjvlCI" title="Video 1" allowFullScreen></iframe>
        <p>{summaries.summary1 || 'Click to load AI summary.'}</p>
        <button onClick={() => loadSummary('Ec19ljjvlCI', 'summary1')} disabled={loading.summary1}>
          {loading.summary1 ? 'Loading...' : 'Load Summary'}
        </button>
      </div>
      <div className="video-container">
        <iframe src="https://www.youtube.com/embed/Z_S0VA4jKes" title="Video 2" allowFullScreen></iframe>
        <p>{summaries.summary2 || 'Click to load AI summary.'}</p>
        <button onClick={() => loadSummary('Z_S0VA4jKes', 'summary2')} disabled={loading.summary2}>
          {loading.summary2 ? 'Loading...' : 'Load Summary'}
        </button>
      </div>
    </div>
  );
}

export default VideoSection;