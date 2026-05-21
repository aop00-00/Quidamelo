import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./FeaturesScroll.css";

// Registramos el plugin
gsap.registerPlugin(ScrollTrigger);

const IconSecurity = () => (
    <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="175" rx="60" ry="15" fill="#000" fillOpacity="0.2" filter="url(#blur-shadow-orange)" />
        <path d="M60 80 V 55 C 60 32.9086 77.9086 15 100 15 C 122.091 15 140 32.9086 140 55 V 80" stroke="url(#paint0_linear_orange)" strokeWidth="24" strokeLinecap="round" />
        <path d="M72 80 V 55 C 72 39.536 84.536 27 100 27 C 115.464 27 128 39.536 128 55 V 80" stroke="url(#paint1_linear_orange)" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
        <rect x="40" y="80" width="120" height="90" rx="20" fill="url(#paint2_linear_orange)" />
        <rect x="40" y="80" width="120" height="90" rx="20" stroke="url(#paint3_linear_orange)" strokeWidth="4" fill="none" />
        <circle cx="100" cy="125" r="25" fill="url(#paint4_linear_orange)" />
        <path d="M100 115 V 130 M100 135 V 138" stroke="#b35c00" strokeWidth="6" strokeLinecap="round" />
        <circle cx="100" cy="135" r="5" fill="#b35c00" />
        <defs>
            <filter id="blur-shadow-orange" x="20" y="140" width="160" height="70" filterUnits="userSpaceOnUse">
                <feGaussianBlur stdDeviation="8" />
            </filter>
            <linearGradient id="paint0_linear_orange" x1="60" y1="15" x2="140" y2="80" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ffe0c4" /> <stop offset="1" stopColor="#ffcba6" />
            </linearGradient>
            <linearGradient id="paint1_linear_orange" x1="100" y1="27" x2="100" y2="80" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="paint2_linear_orange" x1="40" y1="80" x2="160" y2="170" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ff931e" /> <stop offset="1" stopColor="#e6851b" />
            </linearGradient>
            <linearGradient id="paint3_linear_orange" x1="100" y1="80" x2="100" y2="170" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fff0e0" /> <stop offset="1" stopColor="#e6851b" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="paint4_linear_orange" x1="100" y1="100" x2="100" y2="150" gradientUnits="userSpaceOnUse">
                <stop stopColor="#e6851b" />
                <stop offset="1" stopColor="#cc7000" />
            </linearGradient>
        </defs>
    </svg>
);

const IconDigital = () => (
    <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="180" rx="50" ry="12" fill="#000" fillOpacity="0.2" filter="url(#blur-shadow-mobile)" />
        <rect x="55" y="35" width="100" height="150" rx="24" fill="#cc7000" />
        <rect x="50" y="30" width="100" height="150" rx="24" fill="url(#phone-body-gradient)" />
        <rect x="50" y="30" width="100" height="150" rx="24" stroke="url(#phone-edge-light)" strokeWidth="3" fill="none" />
        <rect x="62" y="45" width="76" height="120" rx="12" fill="url(#screen-gradient)" />
        <g filter="url(#glow-effect)">
            <rect x="88" y="105" width="24" height="18" rx="4" fill="white" />
            <path d="M94 105 V 98 C 94 91.3726 106 91.3726 106 98 V 105" stroke="white" strokeWidth="4" strokeLinecap="round" />
            <circle cx="100" cy="114" r="3" fill="#e6851b" />
        </g>
        <defs>
            <filter id="blur-shadow-mobile" x="20" y="150" width="160" height="60" filterUnits="userSpaceOnUse">
                <feGaussianBlur stdDeviation="8" />
            </filter>
            <filter id="glow-effect" x="80" y="85" width="40" height="45" filterUnits="userSpaceOnUse">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
            <linearGradient id="phone-body-gradient" x1="50" y1="30" x2="150" y2="180" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ff931e" /> <stop offset="1" stopColor="#e6851b" />
            </linearGradient>
            <linearGradient id="phone-edge-light" x1="50" y1="30" x2="120" y2="100" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fff0e0" />
                <stop offset="1" stopColor="#ff931e" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="screen-gradient" cx="100" cy="105" r="60" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ffcba6" />
                <stop offset="1" stopColor="#cc7000" />
            </radialGradient>
        </defs>
    </svg>
);

const IconContracts = () => (
    <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="180" rx="60" ry="15" fill="#000" fillOpacity="0.2" filter="url(#blur-shadow-doc)" />
        <rect x="45" y="40" width="110" height="140" rx="16" fill="#ffe0c4" />
        <rect x="40" y="35" width="110" height="140" rx="16" fill="url(#paper-gradient)" />
        <rect x="40" y="35" width="110" height="140" rx="16" stroke="url(#paper-edge-light)" strokeWidth="3" fill="none" />
        <g fill="#ffcba6" opacity="0.6">
            <rect x="60" y="60" width="70" height="8" rx="4" />
            <rect x="60" y="76" width="50" height="8" rx="4" />
            <rect x="60" y="92" width="70" height="8" rx="4" />
            <rect x="60" y="108" width="60" height="8" rx="4" />
        </g>
        <rect x="60" y="140" width="70" height="4" rx="2" fill="#e6851b" />
        <path d="M60 130 L70 140 M70 130 L60 140" stroke="#e6851b" strokeWidth="3" strokeLinecap="round" />
        <g transform="translate(110, 110) rotate(-25)">
            <rect x="5" y="15" width="50" height="12" rx="6" fill="#000" fillOpacity="0.1" filter="url(#blur-pen-shadow)" />
            <rect x="0" y="0" width="60" height="14" rx="7" fill="url(#pen-gradient)" />
            <path d="M0 7 L-10 0 V 14 L0 7Z" fill="#cc7000" />
            <rect x="5" y="2" width="40" height="4" rx="2" fill="white" opacity="0.4" />
        </g>
        <defs>
            <filter id="blur-shadow-doc" x="30" y="155" width="140" height="60" filterUnits="userSpaceOnUse">
                <feGaussianBlur stdDeviation="8" />
            </filter>
            <filter id="blur-pen-shadow" x="-5" y="5" width="70" height="30" filterUnits="userSpaceOnUse">
                <feGaussianBlur stdDeviation="4" />
            </filter>
            <linearGradient id="paper-gradient" x1="40" y1="35" x2="150" y2="175" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fff8f2" /> <stop offset="1" stopColor="#fff0e0" />
            </linearGradient>
            <linearGradient id="paper-edge-light" x1="40" y1="35" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" />
                <stop offset="1" stopColor="#fff8f2" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="pen-gradient" x1="0" y1="0" x2="60" y2="14" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ff931e" />
                <stop offset="1" stopColor="#e6851b" />
            </linearGradient>
        </defs>
    </svg>
);

const IconSupport = () => (
    <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="175" rx="70" ry="15" fill="#000" fillOpacity="0.2" filter="url(#blur-shadow-headset-orange)" />
        <path d="M50 100 C 50 60 70 30 100 30 C 130 30 150 60 150 100" stroke="url(#headband-gradient-orange)" strokeWidth="20" strokeLinecap="round" />
        <path d="M60 90 C 60 65 75 40 100 40 C 125 40 140 65 140 90" stroke="url(#headband-light-orange)" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
        <rect x="35" y="95" width="30" height="60" rx="15" fill="url(#earcup-plastic-orange)" />
        <rect x="45" y="90" width="25" height="70" rx="12.5" fill="url(#earpad-gradient-orange)" />
        <rect x="135" y="95" width="30" height="60" rx="15" fill="url(#earcup-plastic-orange)" />
        <rect x="130" y="90" width="25" height="70" rx="12.5" fill="url(#earpad-gradient-orange)" />
        <path d="M145 150 Q 120 170 90 160" stroke="url(#mic-boom-gradient-orange)" strokeWidth="8" strokeLinecap="round" />
        <circle cx="90" cy="160" r="8" fill="#b35c00" /> <circle cx="90" cy="160" r="4" fill="#ff931e" />
        <defs>
            <filter id="blur-shadow-headset-orange" x="25" y="155" width="150" height="50" filterUnits="userSpaceOnUse">
                <feGaussianBlur stdDeviation="8" />
            </filter>
            <linearGradient id="headband-gradient-orange" x1="50" y1="100" x2="150" y2="30" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ff931e" /> <stop offset="1" stopColor="#e6851b" />
            </linearGradient>
            <linearGradient id="headband-light-orange" x1="100" y1="30" x2="100" y2="90" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fff0e0" /> <stop offset="1" stopColor="#ff931e" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="earcup-plastic-orange" x1="35" y1="95" x2="65" y2="155" gradientUnits="userSpaceOnUse">
                <stop stopColor="#e6851b" />
                <stop offset="1" stopColor="#cc7000" />
            </linearGradient>
            <linearGradient id="earpad-gradient-orange" x1="45" y1="90" x2="70" y2="160" gradientUnits="userSpaceOnUse">
                <stop stopColor="#cc7000" />
                <stop offset="1" stopColor="#b35c00" />
            </linearGradient>
            <linearGradient id="mic-boom-gradient-orange" x1="145" y1="150" x2="90" y2="160" gradientUnits="userSpaceOnUse">
                <stop stopColor="#e6851b" />
                <stop offset="1" stopColor="#ff931e" />
            </linearGradient>
        </defs>
    </svg>
);

const features = [
    {
        id: 1,
        title: "Seguridad 24/7",
        description: "Monitoreo constante con sistemas de CCTV de última generación.",
        linkText: "Conocer más",
        color: "#2563eb", // Azul
        icon: <IconSecurity />
    },
    {
        id: 2,
        title: "Acceso Digital",
        description: "Abre tu bodega, gestiona pagos y autoriza visitas desde la palma de tu mano de forma totalmente digital.",
        linkText: "Conocer más",
        color: "#9333ea", // Morado
        icon: <IconDigital />
    },
    {
        id: 3,
        title: "Contratos Flexibles",
        description: "Contratos sin plazos forzosos y trámites sencillos.",
        linkText: "Conocer más",
        color: "#ea580c", // Naranja
        icon: <IconContracts />
    },
    {
        id: 4,
        title: "Soporte Premium",
        description: "Equipo dedicado listo para resolver cualquier duda operativa de tu espacio con atención personalizada.",
        linkText: "Conocer más",
        color: "#16a34a", // Verde
        icon: <IconSupport />
    }
];

export const FeaturesSection = () => {
    const containerRef = useRef(null);
    const sliderRef = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            // Calculamos cuánto debe desplazarse el contenedor
            const slider = sliderRef.current;
            if (slider) {
                // Adding a bit of padding offset to scrollDistance to ensure it reveals fully
                const scrollDistance = Math.max(0, slider.scrollWidth - window.innerWidth + 100);

                if (scrollDistance > 0) {
                    gsap.to(slider, {
                        x: -scrollDistance,
                        ease: "none",
                        scrollTrigger: {
                            trigger: containerRef.current,
                            pin: true,
                            pinSpacing: true, // Ensures the layout reserves the pinned space
                            scrub: 1, // Suaviza la animación ligada al scroll
                            end: () => `+=${scrollDistance}`, // La duración del scroll es proporcional al ancho de las tarjetas
                        }
                    });
                }
            }
        }, containerRef);

        return () => ctx.revert(); // Limpieza para React
    }, []);

    return (
        <section className="scroll-section" ref={containerRef}>
            <div className="scroll-wrapper" ref={sliderRef}>
                {features.map((feature) => (
                    <div className="feature-card" key={feature.id}>

                        <div className="icon-3d-wrapper">
                            <span className="icon-3d">{feature.icon}</span>
                        </div>

                        <h3>{feature.title}</h3>

                        <p className="card-description">{feature.description}</p>

                        <div className="card-actions">
                            <button
                                className="btn-outline"
                                onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Contacto
                            </button>
                            <button
                                className="btn-solid"
                                onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Cotizar
                            </button>
                        </div>

                    </div>
                ))}
            </div>
        </section>
    );
};
