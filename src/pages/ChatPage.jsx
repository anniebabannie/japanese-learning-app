import { useState, useRef, useEffect } from 'react';

function ChatPage() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'こんにちは！日本語の練習を始めましょう。\nHello! Let\'s start practicing Japanese.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage]
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.message }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'すみません、エラーが発生しました。\nSorry, an error occurred. Please try again.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="border-b border-teal-200">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-semibold tracking-tight text-teal-900">日本語</h1>
          <p className="text-sm text-teal-700 mt-1 font-medium">Japanese practice</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="max-w-3xl mx-auto space-y-8">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] ${
                  message.role === 'user'
                    ? 'bg-teal-700 text-white'
                    : 'bg-teal-100 text-teal-950'
                } rounded-2xl px-5 py-4 transition-all duration-200`}
              >
                <p className="whitespace-pre-wrap break-words leading-relaxed text-[15px] font-medium">
                  {message.content}
                </p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-teal-100 rounded-2xl px-5 py-4">
                <div className="flex space-x-1.5">
                  <div className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                  <div className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-teal-200">
        <div className="max-w-3xl mx-auto px-6 py-6">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-5 py-3.5 bg-teal-100 border-0 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-300 text-[15px] font-medium placeholder:text-teal-600 text-teal-950 transition-all"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="px-8 py-3.5 bg-teal-700 text-white rounded-full text-[15px] font-semibold hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-400 disabled:bg-teal-300 disabled:text-teal-600 disabled:cursor-not-allowed transition-all duration-200"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
