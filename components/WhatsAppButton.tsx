import React from 'react';

const WHATSAPP_NUMBER = '5215512345678'; // Cambia por el número real
const WHATSAPP_MESSAGE = '¡Hola! Me interesa rentar una bodega en Quidamelo.';

export const WhatsAppButton: React.FC = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] hover:bg-[#1ebe57] rounded-full shadow-2xl shadow-green-500/30 transition-all duration-300 hover:scale-110 group"
        >
            {/* WhatsApp SVG Icon */}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                className="w-8 h-8 fill-white"
            >
                <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.132 6.744 3.052 9.38L1.056 31.2l6.048-1.94A15.9 15.9 0 0 0 16.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.31 22.596c-.388 1.094-1.938 2.002-3.17 2.266-.844.178-1.946.32-5.66-1.216-4.752-1.964-7.806-6.78-8.04-7.094-.226-.314-1.9-2.53-1.9-4.826s1.2-3.426 1.628-3.894c.388-.424.912-.614 1.22-.614.148 0 .282.008.402.014.428.018.642.044.924.716.352.838 1.21 2.95 1.316 3.164.108.214.214.498.076.788-.128.296-.24.428-.454.682-.214.254-.42.448-.634.722-.194.24-.414.496-.168.924.246.424 1.094 1.804 2.35 2.922 1.616 1.438 2.978 1.886 3.402 2.094.428.214.674.178.924-.108.254-.292.99-1.152 1.254-1.548.258-.396.52-.33.878-.198.362.128 2.294 1.082 2.688 1.28.396.198.66.296.756.46.098.164.098.952-.29 2.046z" />
            </svg>

            {/* Pulse animation */}
            <span className="absolute w-16 h-16 rounded-full bg-[#25D366] animate-ping opacity-30 pointer-events-none"></span>
        </a>
    );
};
