// Chat flotante (esquina inferior). Respuestas en lib/chatbotEngine.ts, no es ChatGPT
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  X,
  Send,
  Bot,
  MapPin,
  Clock,
  Heart,
  HandCoins,
  type LucideIcon,
} from 'lucide-react';
import DOMPurify from 'dompurify';

type Message = {
  id: string;
  text: string;
  sender: 'bot' | 'user';
};

type QuickReply = {
  label: string;
  keyword: string;
  icon: LucideIcon;
};

// Botones que envían una palabra clave al motor (como si el usuario la escribiera)
const QUICK_REPLIES: QuickReply[] = [
  { label: 'Horarios', keyword: 'horarios', icon: Clock },
  { label: 'Ubicación', keyword: 'dirección', icon: MapPin },
  { label: 'Pedir Oración', keyword: 'oración', icon: Heart },
  { label: 'Dar', keyword: 'donaciones', icon: HandCoins },
];

import { getBotResponse } from '@/lib/chatbotEngine';

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: '¡Hola! Soy el asistente virtual de RPV. ¿En qué puedo apoyarte hoy?',
      sender: 'bot',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const processMessage = (text: string) => {
    if (!text.trim()) return;

    const cleanText = DOMPurify.sanitize(text.trim(), { ALLOWED_TAGS: [] });
    if (!cleanText) return;

    const userMessage = { id: Date.now().toString(), text: cleanText, sender: 'user' as const };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Pequeña pausa para simular que "escribe" (solo UX, no hay llamada a servidor)
    setTimeout(() => {
      const responseText = getBotResponse(userMessage.text);
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), text: responseText, sender: 'bot' },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    processMessage(input);
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-accent text-accent-foreground rounded-full shadow-2xl flex items-center justify-center border-4 border-background"
          >
            <MessageSquare size={28} />
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-1 -right-1 w-5 h-5 bg-foreground rounded-full flex items-center justify-center text-[10px] font-bold text-background"
            >
              1
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] sm:w-[420px] h-[600px] bg-background border border-border shadow-2xl rounded-[32px] flex flex-col overflow-hidden"
          >
            <div className="bg-foreground text-background p-6 flex justify-between items-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-accent/10 opacity-20 pointer-events-none" />
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center rotate-3 shadow-lg">
                  <Bot size={24} className="text-accent-foreground -rotate-3" />
                </div>
                <div>
                  <h3 className="font-display font-black uppercase tracking-tight text-base leading-tight">
                    Asistente RPV
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                      En línea
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-background/20 transition-colors relative z-10"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-muted/5">
              {messages.map((msg) => (
                <motion.div
                  initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-accent text-accent-foreground rounded-tr-none font-medium'
                        : 'bg-background border border-border rounded-tl-none text-foreground'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-background border border-border p-4 rounded-2xl rounded-tl-none flex gap-1.5 items-center">
                    <motion.div
                      className="w-1.5 h-1.5 bg-accent rounded-full"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1, delay: 0 }}
                    />
                    <motion.div
                      className="w-1.5 h-1.5 bg-accent rounded-full"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                    />
                    <motion.div
                      className="w-1.5 h-1.5 bg-accent rounded-full"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                    />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {!isTyping && (
              <div className="px-6 py-2 bg-background flex gap-2 overflow-x-auto no-scrollbar border-t border-border/50">
                {QUICK_REPLIES.map((reply) => (
                  <button
                    key={reply.label}
                    onClick={() => processMessage(reply.keyword)}
                    className="flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full border border-border hover:border-accent hover:bg-accent/5 text-[11px] font-bold uppercase tracking-wider transition-all"
                  >
                    <reply.icon size={12} className="text-accent" />
                    {reply.label}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleSend} className="p-6 bg-background flex items-center gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Escribe tu mensaje..."
                  className="w-full bg-muted/30 border border-border rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-accent transition-all pr-12"
                />
              </div>
              <button
                type="submit"
                disabled={!input.trim()}
                className="w-14 h-14 bg-foreground text-background rounded-2xl flex items-center justify-center disabled:opacity-30 hover:bg-accent hover:text-accent-foreground transition-all shadow-lg"
              >
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
