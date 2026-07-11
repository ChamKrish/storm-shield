/**
 * StormChat Component
 *
 * Real-time situational AI chat for monsoon emergencies.
 * Users describe their current situation and receive immediate,
 * actionable safety guidance powered by Gemini AI.
 */

import { useState, useRef, useEffect } from 'react';
import type { UserProfile, Language, ChatResponse } from '../types';
import './StormChat.css';

interface StormChatProps {
  profile: UserProfile;
  language: Language;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  data?: ChatResponse;
  timestamp: Date;
}

const QUICK_PROMPTS = [
  '🌧️ It\'s raining very heavily right now',
  '⚡ Power is out in my area',
  '🌊 Water is entering my house',
  '🚗 Should I travel to work today?',
  '🤒 Family member is feeling sick',
  '📱 How do I prepare for a power outage?',
];

export default function StormChat({ profile, language }: StormChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      role: 'user',
      content: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text.trim(), profile, language }),
      });

      const data = await response.json();

      if (data.success) {
        const assistantMsg: ChatMessage = {
          role: 'assistant',
          content: data.response,
          data,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch {
      const errorMsg: ChatMessage = {
        role: 'assistant',
        content: 'Sorry, I could not process your request. Please try again or call emergency services (112) if this is urgent.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="storm-chat">
      <div className="chat-header">
        <h2>💬 Storm Chat</h2>
        <p>Describe your situation — get immediate, personalized safety guidance.</p>
      </div>

      {/* Quick Prompts */}
      {messages.length === 0 && (
        <div className="quick-prompts">
          <p className="prompts-label">Try asking:</p>
          <div className="prompts-grid">
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                className="quick-prompt-btn"
                onClick={() => sendMessage(prompt)}
                disabled={isLoading}
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="chat-messages" role="log" aria-live="polite">
        {messages.map((msg, idx) => (
          <div key={idx} className={`chat-bubble ${msg.role}`}>
            <div className="bubble-content">
              <p>{msg.content}</p>

              {/* Action items for assistant responses */}
              {msg.data?.immediateActions && msg.data.immediateActions.length > 0 && (
                <div className="action-items">
                  <strong>⚡ Immediate Actions:</strong>
                  <ul>
                    {msg.data.immediateActions.map((action, i) => (
                      <li key={i}>{action}</li>
                    ))}
                  </ul>
                </div>
              )}

              {msg.data?.doNot && msg.data.doNot.length > 0 && (
                <div className="do-not-items">
                  <strong>🚫 Avoid:</strong>
                  <ul>
                    {msg.data.doNot.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {msg.data?.callEmergency && (
                <div className="emergency-alert">
                  🆘 <strong>CALL EMERGENCY SERVICES NOW: 112</strong>
                </div>
              )}

              {msg.data?.urgencyLevel && (
                <span className={`urgency-badge ${msg.data.urgencyLevel}`}>
                  {msg.data.urgencyLevel.toUpperCase()}
                </span>
              )}
            </div>
            <span className="bubble-time">
              {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}

        {isLoading && (
          <div className="chat-bubble assistant loading">
            <div className="typing-indicator">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="chat-input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your situation..."
          disabled={isLoading}
          aria-label="Type your monsoon-related question or situation"
        />
        <button type="submit" disabled={isLoading || !input.trim()} aria-label="Send message">
          ➤
        </button>
      </form>
    </div>
  );
}
