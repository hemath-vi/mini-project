import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { Button, Card } from '../ui';
import type { Repository } from '../../types';

interface RepositoryAIChatProps {
  repository: Repository;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestedPrompts = [
  "Explain this repository's architecture",
  "How does authentication work?",
  "Show data flow diagram",
  "What files should I read first?",
  "How to set up for development?",
  "What are the main components?",
];

export function RepositoryAIChat({ repository }: RepositoryAIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Hi! I'm your AI assistant for the ${repository.name} repository. I've analyzed the entire codebase and can help you understand the architecture, find specific implementations, or guide you through contributing. What would you like to know?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(input, repository),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const handleSuggestedPrompt = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-300px)] min-h-[500px]">
      {/* Suggested Prompts Sidebar */}
      <div className="lg:col-span-1 order-2 lg:order-1">
        <Card variant="default" padding="md" className="h-full">
          <h3 className="font-semibold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary-500" />
            Suggested Questions
          </h3>
          <div className="space-y-2">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSuggestedPrompt(prompt)}
                className="w-full text-left px-3 py-2 text-sm text-neutral-700 dark:text-neutral-300 bg-neutral-50 dark:bg-neutral-800 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Chat Area */}
      <div className="lg:col-span-3 order-1 lg:order-2 flex flex-col">
        <Card variant="default" padding="none" className="flex-1 flex flex-col overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}
                >
                  {message.role === 'assistant' && (
                    <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.role === 'user'
                        ? 'bg-primary-500 text-white'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    <span className={`text-xs mt-1 block ${message.role === 'user' ? 'text-primary-100' : 'text-neutral-500 dark:text-neutral-400'}`}>
                      {message.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  {message.role === 'user' && (
                    <div className="w-8 h-8 bg-neutral-200 dark:bg-neutral-700 rounded-lg flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-neutral-100 dark:bg-neutral-800 rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-primary-500" />
                    <span className="text-sm text-neutral-500 dark:text-neutral-400">Analyzing...</span>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about the repository..."
                className="flex-1 px-4 py-2.5 bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              />
              <Button
                type="submit"
                variant="primary"
                disabled={!input.trim() || isLoading}
                className="px-4"
              >
                <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}

function generateAIResponse(query: string, repository: Repository): string {
  const responses: Record<string, string> = {
    architecture: `The ${repository.name} repository follows a modular architecture pattern:\n\n**Core Components:**\n- \`src/core/\` - Core business logic\n- \`src/components/\` - UI components\n- \`src/utils/\` - Utility functions\n- \`src/hooks/\` - Custom React hooks\n\nThe architecture emphasizes separation of concerns and testability. Each module is designed to be independently testable and replaceable.`,
    authentication: `Authentication in ${repository.name} is handled through a combination of:\n\n1. **OAuth 2.0 Flow** - GitHub, Google, and custom providers\n2. **JWT Tokens** - Short-lived access tokens with refresh tokens\n3. **Session Management** - Secure cookie-based sessions\n\nKey files to review:\n- \`src/auth/oauth.ts\` - OAuth provider implementations\n- \`src/auth/jwt.ts\` - Token handling\n- \`src/middleware/auth.ts\` - Route protection`,
    setup: `To set up ${repository.name} for development:\n\n1. **Clone the repository**\n   \`\`\`bash\n   git clone https://github.com/${repository.owner}/${repository.name}\n   \`\`\`\n\n2. **Install dependencies**\n   \`\`\`bash\n   npm install\n   \`\`\`\n\n3. **Set up environment variables**\n   Copy \`.env.example\` to \`.env\` and fill in values\n\n4. **Start development server**\n   \`\`\`bash\n   npm run dev\n   \`\`\`\n\nThe server will be available at http://localhost:3000`,
  };

  const lowerQuery = query.toLowerCase();

  if (lowerQuery.includes('architecture') || lowerQuery.includes('structure')) {
    return responses.architecture;
  }
  if (lowerQuery.includes('auth')) {
    return responses.authentication;
  }
  if (lowerQuery.includes('setup') || lowerQuery.includes('start') || lowerQuery.includes('install')) {
    return responses.setup;
  }

  return `Based on my analysis of ${repository.name}, here's what I found:\n\nThe repository contains ${repository.contributors} contributors and has been actively maintained. The main areas include:\n\n1. Core functionality in \`src/\`\n2. Configuration files in root\n3. Documentation in \`docs/\`\n\nWould you like me to dive deeper into any specific area?`;
}
