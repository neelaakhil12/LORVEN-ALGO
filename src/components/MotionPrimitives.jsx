import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Top Scroll Progress Bar that smoothly tracks page scroll position.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-400 via-green-500 to-emerald-300 origin-left z-[100] pointer-events-none shadow-[0_0_12px_rgba(74,222,128,0.8)]"
    />
  );
}

/**
 * Scroll-triggered Reveal wrapper with directional slide, scale, and fade.
 */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 32,
  duration = 0.6,
  once = false,
}) {
  const getInitial = () => {
    switch (direction) {
      case 'down':
        return { opacity: 0, y: -distance };
      case 'left':
        return { opacity: 0, x: distance };
      case 'right':
        return { opacity: 0, x: -distance };
      case 'scale':
        return { opacity: 0, scale: 0.92 };
      case 'up':
      default:
        return { opacity: 0, y: distance };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.14 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container for grid cards & lists on scroll.
 */
export function StaggerGrid({ children, className = '', staggerDelay = 0.08 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 26, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Parallax floating wrapper linked to vertical scroll.
 */
export function ParallaxSection({ children, className = '', offset = 40 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Animated number counter that counts up when scrolled into view.
 */
export function AnimatedCounter({ target, suffix = '', prefix = '', duration = 1.4 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.35 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setCount(0);
      return;
    }
    let startTime = null;
    const isFloat = !Number.isInteger(target);

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = eased * target;
      setCount(isFloat ? Number(val.toFixed(1)) : Math.floor(val));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };
    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

/**
 * Decorative animated candlestick background SVG for dark emerald heroes.
 */
export function AnimatedCandlesticks({ className = '' }) {
  const bars = [
    { x: 40, h: 48, y: 120, delay: 0 },
    { x: 74, h: 66, y: 98, delay: 0.2 },
    { x: 108, h: 42, y: 112, delay: 0.35 },
    { x: 142, h: 78, y: 78, delay: 0.5 },
    { x: 176, h: 58, y: 88, delay: 0.65 },
    { x: 210, h: 92, y: 54, delay: 0.8 },
    { x: 244, h: 72, y: 66, delay: 0.95 },
    { x: 278, h: 108, y: 34, delay: 1.1 },
    { x: 312, h: 86, y: 46, delay: 1.25 },
  ];

  return (
    <svg
      viewBox="0 0 360 190"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {bars.map((b, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: [0.35, 0.72, 0.35], y: [0, -6, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            delay: b.delay,
            ease: 'easeInOut',
          }}
        >
          <line
            x1={b.x + 6}
            y1={b.y - 16}
            x2={b.x + 6}
            y2={b.y + b.h + 16}
            stroke="#22c55e"
            strokeWidth="2"
            strokeOpacity="0.55"
          />
          <rect
            x={b.x}
            y={b.y}
            width="12"
            height={b.h}
            rx="3"
            fill="url(#candleGrad)"
          />
        </motion.g>
      ))}
      <defs>
        <linearGradient id="candleGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ade80" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#15803d" stopOpacity="0.25" />
        </linearGradient>
      </defs>
    </svg>
  );
}
