import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'fade-up' | 'fade-in' | 'scale-up' | 'slide-in-right' | 'slide-in-left';
  delay?: number;
  duration?: number;
  threshold?: number;
  enable?: boolean;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = "",
  animation = 'fade-up',
  delay = 0,
  duration = 800,
  threshold = 0.1,
  enable = true
}) => {
  const [isVisible, setIsVisible] = useState(!enable);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enable) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold, enable]);

  const getBaseTransform = () => {
    switch (animation) {
      case 'fade-up': return 'translate-y-12';
      case 'fade-in': return '';
      case 'scale-up': return 'scale-90';
      case 'slide-in-right': return 'translate-x-12';
      case 'slide-in-left': return '-translate-x-12';
      default: return 'translate-y-12';
    }
  };

  const activeClass = isVisible 
    ? 'opacity-100 translate-x-0 translate-y-0 scale-100' 
    : `opacity-0 ${getBaseTransform()}`;

  return (
    <div
      ref={ref}
      className={`${className} transition-all ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${activeClass}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
};