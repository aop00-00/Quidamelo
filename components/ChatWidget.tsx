import React, { useState, useRef, useEffect } from 'react';
import { Icon } from './Icon';

interface Message {
  id: number;
  type: 'bot' | 'user';
  text: string;
}

const quickActions = [
  { label: '💰 Precios', text: 'Nuestros precios comienzan desde $500/mes para lockers personales. ¿Te gustaría ver el catálogo completo?' },
  { label: '📍 Ubicación', text: 'Estamos ubicados en Av. Principal 123, Zona Industrial. Contamos con acceso vehicular directo.' },
  { label: '🛡️ Seguridad', text: 'Contamos con vigilancia 24/7, circuito cerrado (CCTV) y control de acceso personalizado.' },
  { label: '🕒 Horarios', text: 'Tu código de acceso funciona 24/7. La oficina administrativa abre de Lunes a Sábado de 9am a 6pm.' },
];

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, type: 'bot', text: '¡Hola! Soy el asistente virtual de Quidamelo 🤖. ¿En qué puedo ayudarte hoy?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleQuickAction = (action: { label: string, text: string }) => {
    // Add user selection
    const userMsg: Message = { id: Date.now(), type: 'user', text: action.label };
    setMessages(prev => [...prev, userMsg]);
    
    // Simulate thinking
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      const botMsg: Message = { id: Date.now() + 1, type: 'bot', text: action.text };
      setMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  return (
    <>
      {/* Chat Window */}
      <div 
        className={`fixed bottom-24 right-6 w-[350px] max-w-[calc(100vw-3rem)] bg-white dark:bg-[#1a212e] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden transition-all duration-300 transform origin-bottom-right z-50 flex flex-col ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-10 pointer-events-none'
        }`}
        style={{ height: '500px' }}
      >
        {/* Header */}
        <div className="bg-primary p-4 flex items-center justify-between shadow-md relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white relative">
              <Icon name="smart_toy" className="text-xl" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-primary rounded-full"></span>
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">Asistente Quidamelo</h3>
              <span className="text-blue-100 text-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-blue-200 rounded-full animate-pulse"></span>
                En línea
              </span>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
            <Icon name="close" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-grow p-4 overflow-y-auto bg-gray-50 dark:bg-[#151b24] space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.type === 'user' 
                    ? 'bg-primary text-white rounded-br-none' 
                    : 'bg-white dark:bg-[#252d3d] text-gray-700 dark:text-gray-200 rounded-bl-none border border-gray-100 dark:border-white/5'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white dark:bg-[#252d3d] p-3 rounded-2xl rounded-bl-none border border-gray-100 dark:border-white/5 flex gap-1 items-center h-10 w-16 justify-center">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></span>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions (Footer) */}
        <div className="p-4 bg-white dark:bg-[#1a212e] border-t border-gray-100 dark:border-white/5">
          <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wide">Dudas frecuentes:</p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickAction(action)}
                className="text-xs font-medium px-3 py-2 bg-gray-100 dark:bg-white/5 hover:bg-primary/10 hover:text-primary dark:hover:text-primary text-gray-600 dark:text-gray-300 rounded-lg transition-colors border border-transparent hover:border-primary/20"
              >
                {action.label}
              </button>
            ))}
          </div>
          
          <div className="mt-3 relative">
             <input 
                type="text" 
                placeholder="Escribe tu duda..." 
                className="w-full pl-4 pr-10 py-2.5 bg-gray-100 dark:bg-black/20 border-0 rounded-full text-sm focus:ring-2 focus:ring-primary/20 text-text-main dark:text-white"
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        // Simple fallback for custom input
                        handleQuickAction({ 
                            label: (e.target as HTMLInputElement).value, 
                            text: "Gracias por tu mensaje. Un asesor humano revisará tu consulta y te contactará pronto." 
                        });
                        (e.target as HTMLInputElement).value = '';
                    }
                }}
             />
             <button className="absolute right-2 top-1.5 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
                <Icon name="send" className="text-sm ml-0.5" />
             </button>
          </div>
        </div>
      </div>

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 z-50 group ${
          isOpen ? 'bg-gray-800 rotate-90' : 'bg-primary hover:bg-primary-hover hover:-translate-y-1'
        }`}
      >
        <Icon 
          name={isOpen ? 'close' : 'smart_toy'} 
          className="text-white text-2xl transition-transform" 
          filled={!isOpen}
        />
        
        {/* Notification Badge */}
        {!isOpen && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full border-2 border-white dark:border-background-dark animate-pulse"></span>
        )}
        
        {/* Tooltip */}
        {!isOpen && (
          <div className="absolute right-full mr-4 bg-white dark:bg-card-dark px-4 py-2 rounded-xl shadow-lg border border-gray-100 dark:border-white/5 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <span className="text-sm font-bold text-text-main dark:text-white">¿Tienes dudas?</span>
            <div className="absolute top-1/2 -right-1 w-2 h-2 bg-white dark:bg-card-dark transform -translate-y-1/2 rotate-45 border-r border-t border-gray-100 dark:border-white/5"></div>
          </div>
        )}
      </button>
    </>
  );
};