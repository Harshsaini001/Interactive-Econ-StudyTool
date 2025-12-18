# Economics Study Tool (React + Node.js) - Enhanced Version

Inspired by NotebookLM: Interactive Q&A and video summaries for economics.

## Features
- Audio Dialogue: Teacher-student chat with speech/text.
- Video Summaries: AI summaries with concepts/tips.
- PDF Parsing: Extracts content from Google Drive PDF.

## Setup
1. Clone: `git clone https://github.com/yourusername/economics-study-tool-react.git`
2. Backend: `cd server`, `npm install` (add pdf-parse for PDF).
3. Frontend: `cd client`, `npm install`.
4. .env (backend): OPENAI_API_KEY=your_key
5. Run: Backend `node server.js`, Frontend `npm start`.
6. Open http://localhost:3000 (Chrome for audio).

## Deployment
- Backend: Render/Heroku.
- Frontend: Vercel/Netlify.