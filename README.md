# Japanese Learning Chat App

A Japanese language learning application powered by Claude AI. Practice Japanese through natural conversations with an AI tutor that provides translations, grammar explanations, and corrections.

## Features

- Interactive chat interface for Japanese language practice
- Real-time AI responses using Claude API
- Clean, modern UI with teal color scheme
- Responsive design with Tailwind CSS
- Bilingual support (Japanese and English)

## Setup

1. Clone the repository:
```bash
git clone https://github.com/anniebabannie/japanese-learning-app.git
cd japanese-learning-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```
Edit `.env` and add your Anthropic API key:
```
ANTHROPIC_API_KEY=your_api_key_here
```
Get your API key from [Anthropic Console](https://console.anthropic.com/)

4. Build the frontend:
```bash
npm run build
```

5. Start the server:
```bash
npm start
```

The app will be available at `http://localhost:8080`

## Development

For frontend development with hot reload:
```bash
npm run dev
```

Run tests:
```bash
npm test
```

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Express.js
- **AI**: Claude API (Anthropic)
- **Testing**: Playwright

## License

MIT
