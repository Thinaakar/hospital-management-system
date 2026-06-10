'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Video, Mic, MicOff, VideoOff, PhoneOff, MessageSquare, Send, Heart, Settings, UserPlus } from 'lucide-react';
import { CreateButton, ConfirmButton } from '@/components/ui/action-buttons';
import { useAppActions } from '@/components/ui/app-action-provider';
import { cn } from '@/lib/utils';

export default function TelemedicinePage() {
  const router = useRouter();
  const { openForm, toast } = useAppActions();
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [messages, setMessages] = useState([
    { sender: 'Patient', text: 'Doctor, I have been feeling a bit of dizziness after starting the new medication.', time: '09:42 AM' },
    { sender: 'Dr. James Mitchell', text: 'Hello Eleanor, let us check your daily vitals. Have you taken your blood pressure reading today?', time: '09:43 AM' },
  ]);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    setMessages(prev => [...prev, { sender: 'Dr. James Mitchell', text: inputText, time: '09:45 AM' }]);
    setInputText('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Telehealth Virtual Consultation</h1>
          </div>
          <p className="text-sm text-ivory-500 font-heading mt-1">HD Video, real-time vitals streams, and secure patient connection</p>
        </div>
      </motion.div>

      {/* Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 h-[calc(100vh-220px)]">
        {/* Call Canvas - 3 cols */}
        <div className="xl:col-span-3 flex flex-col gap-4 justify-between h-full">
          {/* Main Video Screen */}
          <div className="flex-1 bg-[#090D1A] rounded-2xl relative overflow-hidden flex items-center justify-center border border-white/5 shadow-2xl">
            {videoOn ? (
              <div className="absolute inset-0 bg-gradient-to-tr from-primary via-[#0F172A] to-[#1E293B] flex items-center justify-center">
                {/* Simulated patient avatar */}
                <div className="text-center text-white space-y-4">
                  <div className="w-24 h-24 rounded-full bg-gold/20 border-2 border-gold/40 flex items-center justify-center text-gold font-display text-4xl mx-auto shadow-lg animate-pulse">
                    EW
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg">Eleanor Whitfield</h3>
                    <p className="text-xs text-ivory-400">Cardiology Patient · Active Connection</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-ivory-500 font-heading text-sm flex flex-col items-center gap-2">
                <VideoOff size={32} className="text-ivory-400" />
                <span>Webcam feed is inactive</span>
              </div>
            )}

            {/* PIP Doctor Camera Feed (Bottom-Right) */}
            <div className="absolute bottom-4 right-4 w-40 h-28 bg-[#162036] rounded-xl border border-white/10 overflow-hidden shadow-lg flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-heading text-xs mx-auto mb-1">
                  JM
                </div>
                <p className="text-[9px] text-ivory-300 font-semibold">Dr. James Mitchell</p>
              </div>
            </div>

            {/* Live ECG Vitals overlay (Top-Left) */}
            <div className="absolute top-4 left-4 bg-primary/80 backdrop-blur-md rounded-xl p-3 border border-white/5 text-white space-y-2 max-w-xs shadow-lg">
              <div className="flex items-center gap-2">
                <Heart size={14} className="text-rose-500 animate-pulse" />
                <span className="text-xs font-heading font-bold">Vitals Stream</span>
              </div>
              <div className="flex gap-4">
                <div>
                  <p className="text-[9px] text-ivory-400">Heart Rate</p>
                  <p className="text-sm font-display font-bold text-rose-400">72 bpm</p>
                </div>
                <div>
                  <p className="text-[9px] text-ivory-400">BP</p>
                  <p className="text-sm font-display font-bold text-blue-400">122/80</p>
                </div>
                <div>
                  <p className="text-[9px] text-ivory-400">SpO₂</p>
                  <p className="text-sm font-display font-bold text-emerald-400">98%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Call Controls */}
          <div className="bg-white/80 backdrop-blur-md border border-ivory-200/50 rounded-2xl p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2">
              <button onClick={() => setMicOn(!micOn)} className={cn("p-3 rounded-xl transition-all duration-300", micOn ? "bg-ivory-100 text-primary hover:bg-ivory-200" : "bg-rose-500 text-white hover:bg-rose-600")}>
                {micOn ? <Mic size={18} /> : <MicOff size={18} />}
              </button>
              <button onClick={() => setVideoOn(!videoOn)} className={cn("p-3 rounded-xl transition-all duration-300", videoOn ? "bg-ivory-100 text-primary hover:bg-ivory-200" : "bg-rose-500 text-white hover:bg-rose-600")}>
                {videoOn ? <Video size={18} /> : <VideoOff size={18} />}
              </button>
            </div>

            <ConfirmButton
              title="End Consultation"
              message="Are you sure you want to end this virtual consultation? The patient will be disconnected."
              confirmLabel="End Consultation"
              successMessage="Consultation ended successfully"
              variant="danger"
              className="px-6 py-3 rounded-xl font-heading font-semibold text-xs tracking-wider shadow-lg transition-transform hover:-translate-y-0.5"
              onConfirm={() => router.push('/telemedicine/waiting-room')}
            >
              <PhoneOff size={16} /> End Consultation
            </ConfirmButton>

            <div className="flex items-center gap-2">
              <CreateButton
                title="Invite Participant"
                description="Send an invite link to join this consultation"
                fields={[
                  { name: 'name', label: 'Participant Name', placeholder: 'Enter name', required: true },
                  { name: 'notes', label: 'Email', type: 'email', placeholder: 'participant@email.com', required: true },
                ]}
                submitLabel="Send Invite"
                successMessage="Invitation sent successfully"
                className="p-3 rounded-xl bg-ivory-100 text-primary hover:bg-ivory-200"
              >
                <UserPlus size={18} />
              </CreateButton>
              <button
                type="button"
                className="p-3 rounded-xl bg-ivory-100 text-primary hover:bg-ivory-200"
                onClick={() =>
                  openForm({
                    title: 'Consultation Settings',
                    description: 'Adjust video and audio preferences',
                    fields: [
                      { name: 'name', label: 'Video Quality', placeholder: 'HD / SD', required: false },
                      { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Optional settings notes' },
                    ],
                    submitLabel: 'Save Settings',
                    onSubmit: () => toast('Settings saved', 'success'),
                  })
                }
              >
                <Settings size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Chat / SOAP Assist Sidebar - 1 col */}
        <div className="glass-card p-4 flex flex-col justify-between h-full lg:col-span-1">
          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            <div className="border-b border-ivory-200/60 pb-3 mb-3 flex items-center justify-between">
              <h3 className="font-heading font-bold text-sm text-primary flex items-center gap-2">
                <MessageSquare size={16} className="text-gold" /> Consultation Chat
              </h3>
            </div>

            {/* Chat message logs */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
              {messages.map((msg, i) => (
                <div key={i} className={cn("p-3 rounded-xl max-w-[90%] text-xs", msg.sender === 'Patient' ? "bg-ivory-100/80 text-primary self-start" : "bg-primary text-white self-end ml-auto")}>
                  <p className="font-semibold text-[10px] opacity-70 mb-0.5">{msg.sender}</p>
                  <p className="leading-relaxed">{msg.text}</p>
                  <p className="text-[8px] opacity-60 text-right mt-1">{msg.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Chat text input */}
          <div className="flex gap-2 pt-4 border-t border-ivory-200/60 mt-4">
            <input
              type="text" placeholder="Type a message..."
              value={inputText} onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="input-premium py-2 px-3 text-xs flex-1"
            />
            <button onClick={handleSendMessage} className="p-2.5 rounded-xl bg-gold hover:bg-gold-600 text-primary transition-colors flex items-center justify-center shrink-0">
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
