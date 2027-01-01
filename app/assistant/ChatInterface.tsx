'use client'

import { useState, useRef, useEffect } from 'react';
import { Send, User, Sparkles, Loader2 } from 'lucide-react';

// Tipe data untuk pesan
type Message = {
  id: string;
  role: 'user' | 'ai';
  content: string;
};

export default function ChatInterface({ 
  userName, 
  askAI 
}: { 
  userName: string, 
  askAI: (q: string) => Promise<string> 
}) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: `Halo ${userName}! Saya adalah Asisten Pintar Untungin. Ada yang bisa saya bantu terkait strategi harga, analisis untung-rugi, atau masalah bisnis toko Anda hari ini?`
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Otomatis scroll ke bawah saat ada pesan baru
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    
    // Tambahkan pesan user ke layar
    const newUserMsg: Message = { id: Date.now().toString(), role: 'user', content: userText };
    setMessages(prev => [...prev, newUserMsg]);
    setIsLoading(true);

    try {
      // Panggil fungsi Server Action AI
      const aiResponse = await askAI(userText);
      
      // Tambahkan balasan AI ke layar
      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        role: 'ai', 
        content: aiResponse 
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        role: 'ai', 
        content: "Maaf, sistem AI sedang sibuk. Silakan coba beberapa saat lagi." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[600px]">
      {/* Header Chat */}
      <div className="bg-gradient-to-r from-untungin-dark to-untungin-primary p-4 flex items-center gap-3">
        <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
          <Sparkles className="text-amber-300" size={24} />
        </div>
        <div>
          <h2 className="text-white font-bold text-lg">Tanya Untungin AI</h2>
          <p className="text-white/70 text-xs font-medium">Konsultan Bisnis Pribadi Anda</p>
        </div>
      </div>

      {/* Area Pesan */}
      <div className="flex-1 p-6 overflow-y-auto bg-gray-50/50 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            {/* Avatar */}
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'user' ? 'bg-gray-200 text-gray-600' : 'bg-emerald-100 text-untungin-primary'
            }`}>
              {msg.role === 'user' ? <User size={20} /> : <Sparkles size={20} />}
            </div>
            
            {/* Balon Chat */}
            <div className={`max-w-[75%] p-4 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-untungin-primary text-white rounded-tr-none shadow-sm' 
                : 'bg-white border border-gray-100 text-gray-700 rounded-tl-none shadow-sm'
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        
        {/* Indikator Loading */}
        {isLoading && (
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-untungin-primary flex items-center justify-center shrink-0">
              <Loader2 size={20} className="animate-spin" />
            </div>
            <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Area Ketik Pesan */}
      <div className="p-4 bg-white border-t border-gray-100">
        <form onSubmit={handleSend} className="flex gap-3 relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tanyakan sesuatu tentang bisnis Anda..." 
            className="flex-1 border border-gray-200 bg-gray-50 rounded-xl pl-4 pr-12 py-3 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-untungin-primary focus:border-transparent transition-all"
            disabled={isLoading}
          />
          <button 
            type="submit" 
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 bottom-2 aspect-square bg-untungin-primary hover:bg-emerald-600 disabled:bg-gray-300 text-white rounded-lg flex items-center justify-center transition-colors"
          >
            <Send size={18} className={input.trim() ? "ml-1" : ""} />
          </button>
        </form>
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide">
          <button type="button" onClick={() => setInput("Bagaimana cara menaikkan margin laba?")} className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors">Bagaimana cara menaikkan margin laba?</button>
          <button type="button" onClick={() => setInput("Apa strategi diskon yang tidak merugikan?")} className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors">Strategi diskon aman?</button>
        </div>
      </div>
    </div>
  );
}