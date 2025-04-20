import React, { useState } from 'react';
import { Sparkles, Send, X } from 'lucide-react';
import Card from '../common/Card';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [conversation, setConversation] = useState<{
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
  }[]>([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI productivity assistant. How can I help you today?',
      timestamp: new Date(),
    },
  ]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    // Add user message to conversation
    setConversation([
      ...conversation,
      {
        role: 'user',
        content: message,
        timestamp: new Date(),
      },
    ]);

    // Clear input
    setMessage('');

    // Simulate AI response (in a real app, this would call an API)
    setTimeout(() => {
      let response = '';
      
      if (message.toLowerCase().includes('productivity')) {
        response = 'Based on your work patterns, I recommend scheduling focused work sessions in the morning when your productivity is highest.';
      } else if (message.toLowerCase().includes('report')) {
        response = 'I can generate a productivity report for you. Would you like to see your time distribution by project or task?';
      } else if (message.toLowerCase().includes('meeting')) {
        response = 'I notice you have several meetings scheduled today. Would you like me to suggest which ones could be converted to async updates?';
      } else {
        response = 'I\'m here to help optimize your workflow and boost productivity. You can ask me about work patterns, time management, or task prioritization.';
      }

      setConversation((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: response,
          timestamp: new Date(),
        },
      ]);
    }, 1000);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Floating button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-blue-600 text-white rounded-full p-3 shadow-lg hover:bg-blue-700 transition-colors"
        >
          <Sparkles size={24} />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 sm:w-96 shadow-xl rounded-lg overflow-hidden z-20">
          <Card padding="none" className="flex flex-col h-96">
            <div className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center">
              <div className="flex items-center">
                <Sparkles size={18} className="mr-2" />
                <h3 className="font-medium">AI Assistant</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200">
                <X size={18} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {conversation.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-2 ${
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <p>{msg.content}</p>
                    <p className={`text-xs mt-1 ${
                      msg.role === 'user' ? 'text-blue-200' : 'text-gray-500'
                    }`}>
                      {formatTime(msg.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-gray-200 p-3">
              <div className="flex items-center">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me anything..."
                  className="flex-1 border border-gray-300 rounded-l-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-blue-600 text-white px-3 py-2 rounded-r-md hover:bg-blue-700"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Powered by AI to help optimize your productivity
              </p>
            </div>
          </Card>
        </div>
      )}
    </>
  );
};

export default AIAssistant;