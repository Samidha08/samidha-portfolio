import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { label: 'HOME',       id: 'home' },
  { label: 'EXPERTISE',  id: 'skills' },
  { label: 'EXPERIENCE', id: 'experience' },
  { label: 'PROJECTS',   id: 'projects' },
  { label: 'CONTACT',    id: 'contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 2rem',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.3s',
        background: scrolled
          ? 'rgba(5,5,15,0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(129,140,248,0.08)' : 'none',
      }}
    >
      <motion.span
        whileHover={{ scale: 1.05 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '1rem',
          fontWeight: 700,
          color: '#818cf8',
          cursor: 'pointer',
          letterSpacing: '0.05em',
        }}
      >
        SP<span style={{ color: '#ffffff50' }}>.dev</span>
      </motion.span>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: '2rem' }} className="nav-desktop">
        {links.map(({ label, id }) => (
          <button
            key={`desktop-${id}`}
            onClick={() => scrollTo(id)}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: active === id ? '1px solid #818cf8' : '1px solid transparent',
              cursor: 'pointer',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.78rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: active === id ? '#818cf8' : 'rgba(255,255,255,0.55)',
              transition: 'color 0.2s, border-color 0.2s',
              padding: '4px 0',
              paddingBottom: 6,
            }}
            onMouseEnter={(e) => { if (active !== id) e.currentTarget.style.color = '#60a5fa'; }}
            onMouseLeave={(e) => { if (active !== id) e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Mobile hamburger */}
      <button
        className="nav-mobile"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#818cf8',
          fontSize: '1.4rem',
          lineHeight: 1,
        }}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'absolute',
              top: 64,
              left: 0,
              right: 0,
              background: 'rgba(5,5,15,0.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(129,140,248,0.1)',
              padding: '1rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            {links.map(({ label, id }) => (
              <button
                key={`mobile-${id}`}
                onClick={() => scrollTo(id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.9rem',
                  color: 'rgba(255,255,255,0.8)',
                  textAlign: 'left',
                  padding: '0.4rem 0',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
