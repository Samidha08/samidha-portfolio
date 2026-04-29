import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STEPS = [
  { text: 'import React from "react"', color: '#c792ea' },
  { text: 'const Portfolio = () => {', color: '#82aaff' },
  { text: '  // loading samidha.powar...', color: '#546e7a' },
  { text: '  const [ready, setReady] = useState(false)', color: '#f78c6c' },
  { text: '  useEffect(() => setReady(true), [])', color: '#c3e88d' },
  { text: '  return <App />', color: '#89ddff' },
  { text: '}', color: '#82aaff' },
  { text: 'export default Portfolio ✓', color: '#818cf8' },
];

export default function Loader({ onDone }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (step < STEPS.length) {
      const delay = step === 0 ? 200 : step === STEPS.length - 1 ? 180 : 130;
      const t = setTimeout(() => setStep((s) => s + 1), delay);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => { setDone(true); setTimeout(onDone, 500); }, 400);
      return () => clearTimeout(t);
    }
  }, [step, onDone]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#05050f',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 0,
          }}
        >
          {/* React logo spinner */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
            style={{ marginBottom: '2.5rem', position: 'relative', width: 60, height: 60 }}
          >
            <ReactLogo />
          </motion.div>

          {/* Code lines */}
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)',
              lineHeight: 2,
              width: 'min(440px, 90vw)',
            }}
          >
            {STEPS.slice(0, step).map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                style={{ color: s.color }}
              >
                {s.text}
              </motion.div>
            ))}
            {step < STEPS.length && (
              <span
                style={{
                  display: 'inline-block',
                  width: 8,
                  height: '1em',
                  background: '#818cf8',
                  verticalAlign: 'middle',
                  animation: 'blink 0.8s step-end infinite',
                }}
              />
            )}
          </div>

          {/* Progress bar */}
          <div
            style={{
              marginTop: '2.5rem',
              width: 'min(440px, 90vw)',
              height: 2,
              background: 'rgba(255,255,255,0.06)',
              borderRadius: 1,
              overflow: 'hidden',
            }}
          >
            <motion.div
              animate={{ width: `${(step / STEPS.length) * 100}%` }}
              transition={{ duration: 0.15 }}
              style={{
                height: '100%',
                background: 'linear-gradient(to right, #818cf8, #60a5fa)',
                borderRadius: 1,
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ReactLogo() {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" width="60" height="60">
      <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
      <g stroke="#61dafb" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}
