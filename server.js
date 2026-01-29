import express from 'express';
import Anthropic from '@anthropic-ai/sdk';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 8080;

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

app.use(express.json());

// Serve static files from the dist directory
app.use(express.static(path.join(__dirname, 'dist')));

// Chat API endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;

    // Prepare messages for Anthropic API
    const apiMessages = messages.map(msg => ({
      role: msg.role,
      content: msg.content
    }));

    // Call Anthropic API
    const response = await anthropic.messages.create({
      model: 'claude-3-5-haiku-20241022',
      max_tokens: 1024,
      system: 'You are a helpful Japanese language tutor. Help the user practice Japanese by having natural conversations. When appropriate, provide translations, explanations of grammar, and corrections. Mix Japanese and English to help learning. Be encouraging and patient.',
      messages: apiMessages,
    });

    res.json({ message: response.content[0].text });
  } catch (error) {
    console.error('Error calling Anthropic API:', error);
    res.status(500).json({ error: 'Failed to get response from AI' });
  }
});

// Serve index.html for all other routes (SPA routing)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
