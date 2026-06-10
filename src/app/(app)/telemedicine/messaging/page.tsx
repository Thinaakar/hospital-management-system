'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Search, Send, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const threads = [
  { id: 'eleanor', name: 'Eleanor Whitfield', mrn: 'MRN-10045', preview: 'Yes, Eleanor. That is fine...', messages: [
    { sender: 'Patient', text: 'Good morning Dr. Mitchell. Can I take my dose earlier today?', time: '08:30 AM' },
    { sender: 'Dr. James Mitchell', text: 'Yes, Eleanor. That is fine as long as you take it with breakfast.', time: '08:42 AM' },
  ]},
  { id: 'marcus', name: 'Marcus Chen', mrn: 'MRN-10046', preview: 'Thank you for the follow-up...', messages: [
    { sender: 'Patient', text: 'The post-op recovery is going well.', time: '07:15 AM' },
    { sender: 'Dr. James Mitchell', text: 'Thank you for the follow-up. Continue the prescribed regimen.', time: '07:30 AM' },
  ]},
  { id: 'david', name: 'David Okonkwo', mrn: 'MRN-10048', preview: 'When should I schedule my next...', messages: [
    { sender: 'Patient', text: 'When should I schedule my next virtual visit?', time: '06:50 AM' },
    { sender: 'Dr. James Mitchell', text: 'Let us plan for next Tuesday at 2:30 PM.', time: '07:00 AM' },
  ]},
];

export default function TelemedicineMessagingPage() {
  const [activeThread, setActiveThread] = useState(threads[0].id);
  const [threadMessages, setThreadMessages] = useState<Record<string, typeof threads[0]['messages']>>(
    Object.fromEntries(threads.map((t) => [t.id, t.messages])),
  );
  const [input, setInput] = useState('');

  const currentThread = threads.find((t) => t.id === activeThread) ?? threads[0];
  const messages = threadMessages[activeThread] ?? [];

  const handleSend = () => {
    if (!input.trim()) return;
    setThreadMessages((prev) => ({
      ...prev,
      [activeThread]: [...(prev[activeThread] ?? []), { sender: 'Dr. James Mitchell', text: input, time: '09:05 AM' }],
    }));
    setInput('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Secure Message Center</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">HIPAA-compliant doctor-patient clinical messaging and status sync</p>
        </div>
      </motion.div>

      {/* Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-220px)]">
        {/* Patient threads list */}
        <div className="glass-card p-5 space-y-4 lg:col-span-1 h-full flex flex-col">
          <h3 className="section-heading text-sm">Active Threads</h3>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ivory-400" />
            <input type="text" placeholder="Search threads..." className="input-premium pl-9 py-2 text-xs" />
          </div>
          <div className="space-y-1 flex-1 overflow-y-auto">
            {threads.map((thread) => (
              <button
                key={thread.id}
                type="button"
                onClick={() => setActiveThread(thread.id)}
                className={cn(
                  'w-full text-left p-3 rounded-xl flex items-center justify-between transition-colors',
                  activeThread === thread.id ? 'bg-primary text-white' : 'hover:bg-ivory-100/80 text-primary',
                )}
              >
                <div>
                  <h4 className="text-xs font-heading font-bold">{thread.name}</h4>
                  <p className={cn('text-[10px] mt-0.5', activeThread === thread.id ? 'opacity-75' : 'text-ivory-500')}>
                    {thread.preview}
                  </p>
                </div>
                {activeThread === thread.id && <span className="w-2 h-2 rounded-full bg-gold" />}
              </button>
            ))}
          </div>
        </div>

        {/* Message board */}
        <div className="glass-card p-5 lg:col-span-3 h-full flex flex-col justify-between">
          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            <div className="border-b border-ivory-200/60 pb-3 mb-4">
              <h3 className="font-heading font-bold text-base text-primary">{currentThread.name}</h3>
              <p className="text-xs text-ivory-500">{currentThread.mrn} · Active secure connection</p>
            </div>

            {/* Chat logs */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin">
              {messages.map((m, i) => (
                <div key={i} className={cn("p-4 rounded-2xl max-w-[70%] text-sm shadow-sm",
                  m.sender === 'Patient' ? "bg-ivory-100/80 text-primary self-start mr-auto" : "bg-primary text-white self-end ml-auto"
                )}>
                  <p className="font-semibold text-[10px] opacity-75 mb-1">{m.sender}</p>
                  <p className="leading-relaxed">{m.text}</p>
                  <div className="flex items-center justify-end gap-1 mt-1 opacity-60 text-[9px]">
                    <span>{m.time}</span>
                    {m.sender !== 'Patient' && <Check size={10} />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typing area */}
          <div className="flex gap-2 pt-4 border-t border-ivory-200/60 mt-4">
            <input
              type="text" placeholder="Type a secure message..."
              value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="input-premium py-3 px-4 text-sm flex-1"
            />
            <button onClick={handleSend} className="btn-gold px-5 py-3 rounded-xl flex items-center justify-center shrink-0">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
