import React, { useState } from 'react';
import { Icon } from './Icon';

interface LoginPageProps {
  onLogin: () => void;
  onAdminLogin: () => void; // New prop for admin login
  onBack: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onAdminLogin, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate check for admin email
    if (email.toLowerCase().includes('admin')) {
         setTimeout(() => {
            setLoading(false);
            onAdminLogin();
          }, 1500);
         return;
    }

    // Simulate standard network request
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background-light dark:bg-background-dark relative overflow-hidden p-4">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-md bg-white dark:bg-[#1a212e] rounded-3xl shadow-2xl border border-gray-100 dark:border-white/5 overflow-hidden relative z-10">
        
        {/* Header */}
        <div className="px-8 pt-8 pb-6">
          <button 
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors mb-6"
          >
            <Icon name="arrow_back" className="text-lg" /> Volver al inicio
          </button>
          
          <div className="flex items-center gap-3 mb-2">
             <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Icon name="warehouse" filled />
             </div>
             <h1 className="text-2xl font-black text-text-main dark:text-white">Bienvenido</h1>
          </div>
          <p className="text-gray-500 dark:text-gray-400">Ingresa a tu panel de control de Quidamelo.</p>
        </div>

        {/* Form */}
        <div className="px-8 pb-10">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 ml-1">Usuario</label>
              <div className="relative">
                <input 
                  type="text" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ingresa tu usuario"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-text-main dark:text-white placeholder-gray-400 text-sm"
                />
                <Icon name="person" className="absolute left-3 top-3.5 text-gray-400 text-lg" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                 <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Contraseña (Opcional)</label>
                 <a href="#" className="text-xs text-primary hover:underline">¿Olvidaste tu contraseña?</a>
              </div>
              <div className="relative">
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-text-main dark:text-white placeholder-gray-400 text-sm"
                />
                <Icon name="lock" className="absolute left-3 top-3.5 text-gray-400 text-lg" />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="mt-2 w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 px-6 rounded-xl shadow-xl shadow-primary/20 transition-all transform hover:-translate-y-1 hover:shadow-primary/30 active:translate-y-0 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                   <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                   Ingresando...
                </>
              ) : (
                <>
                   <span>Ingresar</span>
                   <Icon name="login" className="text-lg" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5 flex flex-col items-center gap-4">
            <p className="text-xs text-gray-500">
              ¿Aún no tienes una bodega? <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }} className="text-primary font-bold hover:underline">Cotizar ahora</a>
            </p>
            
            <button 
                type="button"
                onClick={onAdminLogin}
                className="text-xs uppercase font-bold text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors flex items-center gap-2 p-2 cursor-pointer z-50"
            >
                <Icon name="shield" className="text-sm" /> Portal Administrativo
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};