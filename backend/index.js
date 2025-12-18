const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');
const { YouTubeTranscriptApi } = require('youtube-transcript');
const pdfParse = require('pdf-parse'); // Add: npm install pdf-parse
const axios = require('axios'); // Add: npm install axios
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// PDF Parsing Function
async function parsePDF(url) {
    try {
        const response = await axios.get(url, { responseType: 'arraybuffer' });
        const data = await pdfParse(Buffer.from(response.data));
        return data.text.substring(0, 2000); // Limit for API
    } catch (error) {
        console.error('PDF parse error: - index.js:22', error);
        return 'Error parsing PDF. Using placeholder content.';
    }
}

// Load PDF on startup
let ECONOMICS_CONTENT = 'Loading PDF...';
parsePDF('https://drive.google.com/uc?export=download&id=1K9tjpEljoDnYXwW1y4jt_gxW1753lxBW').then(content => {
    ECONOMICS_CONTENT = content;
});

app.post('/chat', async(req, res) => {
    const { question } = req.body;
    const prompt = `You are a knowledgeable economics teacher. Based on this chapter: ${ECONOMICS_CONTENT}. Respond engagingly. Student: ${question}`;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4',
            messages: [{ role: 'user', content: prompt }],
            max_tokens: 200,
        });
        res.json({ response: response.choices[0].message.content });
    } catch (error) {
        res.status(500).json({ error: 'AI error. Check API key.' });
    }
});

app.get('/video_summary/:videoId', async(req, res) => {
    const { videoId } = req.params;
    try {
        const transcript = await YouTubeTranscriptApi.getTranscript(videoId);
        const fullText = transcript.map(item => item.text).join(' ');
        const prompt = `Summarize economics video: ${fullText.substring(0, 2000)}. Include concepts and exam tips.`;

        const response = await openai.chat.completions.create({
            model: 'gpt-4',
            messages: [{ role: 'user', content: prompt }],
            max_tokens: 300,
        });
        res.json({ summary: response.choices[0].message.content });
    } catch (error) {
        res.json({ summary: 'Transcript unavailable. Summary: Covers supply/demand basics. Tips: Graph curves.' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server on ${PORT} - index.js:68`));