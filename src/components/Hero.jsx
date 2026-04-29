import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { personal } from '../data/portfolio';

const roles = [
  'Frontend Engineer',
  'Code Quality Enthusiast',
  'Performance Obsessive',
  'Design Systems Builder',
  'UI Craftsperson',
];

const badges = [
  { label: 'React',          x: '6%',  y: '14%' },
  { label: 'TypeScript',     x: '62%', y: '8%'  },
  { label: 'Next.js',        x: '74%', y: '36%' },
  { label: 'MongoDB',        x: '58%', y: '76%' },
  { label: 'CSS Animations', x: '4%',  y: '68%' },
  { label: 'Redux',          x: '72%', y: '60%' },
  { label: 'JavaScript',     x: '18%', y: '84%' },
  { label: 'GraphQL',        x: '2%',  y: '42%' },
];

function TypeWriter({ words }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let t;
    if (!deleting && displayed.length < word.length)
      t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
    else if (!deleting && displayed.length === word.length)
      t = setTimeout(() => setDeleting(true), 2000);
    else if (deleting && displayed.length > 0)
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    else { setDeleting(false); setIndex(i => i + 1); }
    return () => clearTimeout(t);
  }, [displayed, deleting, index, words]);

  return (
    <span style={{ color: '#60a5fa' }}>
      {displayed}
      <span style={{
        display: 'inline-block', width: 2, height: '1em',
        background: '#60a5fa', marginLeft: 3, verticalAlign: 'middle',
        animation: 'blink 1s step-end infinite',
      }} />
    </span>
  );
}

function Badge({ label, x, y, delay, floatDuration }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.35 }}
      style={{
        position: 'absolute', left: x, top: y,
        background: 'rgba(4,4,16,0.92)',
        border: '1px solid rgba(129,140,248,0.2)',
        borderRadius: 6,
        padding: '0.25rem 0.6rem',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '0.67rem',
        color: 'rgba(255,255,255,0.65)',
        whiteSpace: 'nowrap',
        backdropFilter: 'blur(8px)',
        boxShadow: '0 4px 14px rgba(0,0,0,0.35)',
        zIndex: 3,
      }}
    >
      <motion.span
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: floatDuration, repeat: Infinity, ease: 'easeInOut', delay }}
        style={{ display: 'flex', alignItems: 'center', gap: 4 }}
      >
        <span style={{ color: '#818cf8' }}>✦</span>
        {label}
      </motion.span>
    </motion.div>
  );
}

function GlowButton({ children, onClick, primary, href, download }) {
  const [hovered, setHovered] = useState(false);
  const style = {
    display: 'inline-flex', alignItems: 'center', gap: 4,
    padding: '0.72rem 1.4rem', borderRadius: 4,
    border: `1px solid ${primary ? '#818cf8' : 'rgba(255,255,255,0.15)'}`,
    background: primary
      ? (hovered ? 'rgba(129,140,248,0.2)' : 'rgba(129,140,248,0.08)')
      : (hovered ? 'rgba(255,255,255,0.06)' : 'transparent'),
    color: primary ? '#818cf8' : 'rgba(255,255,255,0.7)',
    cursor: 'pointer',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.77rem', letterSpacing: '0.08em', textTransform: 'uppercase',
    textDecoration: 'none',
    transition: 'background 0.2s, box-shadow 0.2s',
    boxShadow: primary && hovered ? '0 0 22px rgba(129,140,248,0.2)' : 'none',
  };
  if (href) return (
    <motion.a href={href} download={download}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={style}>
      {children}
    </motion.a>
  );
  return (
    <motion.button
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onClick={onClick} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={style}>
      {children}
    </motion.button>
  );
}

function CornerBracket({ position }) {
  const size = 32, b = 1.5, c = 'rgba(129,140,248,0.22)';
  const base = { position: 'absolute', width: size, height: size, zIndex: 2 };
  const sides = {
    'tl': { top: 10, left: 10, borderTop: `${b}px solid ${c}`, borderLeft: `${b}px solid ${c}` },
    'tr': { top: 10, right: 10, borderTop: `${b}px solid ${c}`, borderRight: `${b}px solid ${c}` },
    'bl': { bottom: 10, left: 10, borderBottom: `${b}px solid ${c}`, borderLeft: `${b}px solid ${c}` },
    'br': { bottom: 10, right: 10, borderBottom: `${b}px solid ${c}`, borderRight: `${b}px solid ${c}` },
  }[position];
  return <div style={{ ...base, ...sides }} />;
}

function GithubIcon()   { return <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.11-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.005 2.04.138 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.56 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z"/></svg>; }
function LinkedinIcon() { return <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.44v6.3zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45C23.2 24 24 23.22 24 22.27V1.73C24 .77 23.2 0 22.22 0z"/></svg>; }
function TwitterIcon()  { return <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>; }

export default function Hero() {
  return (
    <section
      id="about"
      className="hero-grid"
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        gap: '2rem',
        padding: '5rem clamp(1.5rem, 6vw, 8rem) 3rem',
        position: 'relative',
        zIndex: 1,
      }}
    >
      {/* ── LEFT ── */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem',
            color: '#60a5fa', letterSpacing: '0.18em', textTransform: 'uppercase',
            marginBottom: '0.9rem',
          }}
        >
          {'<hello world />'}
        </motion.p>

        <h1 style={{
          fontSize: 'clamp(2.8rem, 5.5vw, 5.5rem)', fontWeight: 900,
          lineHeight: 1.0, margin: '0 0 0.1em', letterSpacing: '-0.03em', color: '#fff',
        }}>
          {personal.name.split(' ').map((w, i) => (
            <span key={i} style={{ display: 'block' }}>{w}</span>
          ))}
        </h1>

        <h2 style={{
          fontSize: 'clamp(1rem, 2vw, 1.5rem)', fontWeight: 400,
          margin: '0.8rem 0 1.4rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '-0.01em',
        }}>
          <TypeWriter words={roles} />
        </h2>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          style={{
            fontSize: 'clamp(0.88rem, 1.4vw, 1rem)', color: 'rgba(255,255,255,0.5)',
            maxWidth: 460, lineHeight: 1.8, marginBottom: '2rem',
          }}
        >
          {personal.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}
          style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginBottom: '2.2rem' }}
        >
          <GlowButton primary onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            View Projects
          </GlowButton>
          <GlowButton onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Get in Touch
          </GlowButton>
          <GlowButton href="/resume.pdf" download>
            Resume&nbsp;
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </GlowButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
          style={{ borderLeft: '2px solid rgba(129,140,248,0.22)', paddingLeft: '1rem', maxWidth: 440 }}
        >
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.9, margin: 0 }}>
            Frontend Engineer with{' '}
            <span style={{ color: '#60a5fa', fontWeight: 600 }}>3.5 years</span> building high-scale, compliance-critical platforms at{' '}
            <span style={{ color: 'rgba(255,255,255,0.75)', fontWeight: 600 }}>Jio Platforms Ltd.</span>{' '}
            Delivering systems that handle{' '}
            <span style={{ color: '#818cf8', fontWeight: 600 }}>1.6M+ daily transactions</span>.{' '}
            Shortlisted by{' '}
            <span style={{ color: 'rgba(255,255,255,0.75)' }}>MeitY & NeGD</span>
            {' '}for the Code for Consent – DPDP Innovation Challenge.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
          style={{ display: 'flex', gap: '1rem', marginTop: '1.8rem' }}
        >
          {[
            { label: 'GitHub',   url: personal.github,   icon: <GithubIcon /> },
            { label: 'LinkedIn', url: personal.linkedin,  icon: <LinkedinIcon /> },
            { label: 'Twitter',  url: personal.twitter,   icon: <TwitterIcon /> },
          ].map(s => (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" title={s.label}
              style={{ color: 'rgba(255,255,255,0.28)', transition: 'color 0.2s', display: 'flex' }}
              onMouseEnter={e => e.currentTarget.style.color = '#818cf8'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.28)'}
            >{s.icon}</a>
          ))}
        </motion.div>
      </motion.div>

      {/* ── RIGHT — Creative Visual ── */}
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        style={{
          position: 'relative', height: 500,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        {/* Dot grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(rgba(129,140,248,0.1) 1px, transparent 1px)',
          backgroundSize: '26px 26px', borderRadius: 12,
        }} />

        {/* Corner brackets */}
        <CornerBracket position="tl" />
        <CornerBracket position="tr" />
        <CornerBracket position="bl" />
        <CornerBracket position="br" />

        {/* Orbit rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
          style={{
            position: 'absolute', width: 330, height: 330,
            borderRadius: '50%', border: '1px dashed rgba(129,140,248,0.1)',
          }}
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 32, ease: 'linear' }}
          style={{
            position: 'absolute', width: 250, height: 250,
            borderRadius: '50%', border: '1px dashed rgba(129,140,248,0.06)',
          }}
        />

        {/* Central avatar */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{
            position: 'absolute', inset: -24, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(129,140,248,0.1) 0%, transparent 70%)',
            filter: 'blur(10px)',
          }} />
          <div style={{
            width: 175, height: 175, borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(129,140,248,0.07) 0%, rgba(100,60,255,0.14) 100%)',
            border: '1.5px solid rgba(129,140,248,0.22)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
            boxShadow: '0 0 40px rgba(129,140,248,0.07), inset 0 0 30px rgba(129,140,248,0.03)',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '0.62rem',
                color: 'rgba(129,140,248,0.45)', letterSpacing: '0.2em', marginBottom: 7,
              }}>{'{ }'}</div>
              <div style={{
                fontSize: '2.6rem', fontWeight: 900, lineHeight: 1,
                background: 'linear-gradient(135deg, #818cf8 0%, #60a5fa 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.04em',
              }}>SP</div>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '0.52rem',
                color: 'rgba(255,255,255,0.28)', letterSpacing: '0.14em', marginTop: 7,
              }}>FE_ENGINEER</div>
            </div>
          </div>
        </div>

        {/* Floating badges */}
        {badges.map((b, i) => (
          <Badge key={b.label} label={b.label} x={b.x} y={b.y} delay={0.5 + i * 0.12} floatDuration={3 + i * 0.35} />
        ))}

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}
          style={{
            position: 'absolute', bottom: '4%', left: '50%', transform: 'translateX(-50%)',
            background: 'rgba(4,4,16,0.95)', border: '1px solid rgba(129,140,248,0.2)',
            borderRadius: 8, padding: '0.45rem 1rem',
            display: 'flex', alignItems: 'center', gap: 8,
            whiteSpace: 'nowrap', zIndex: 4, backdropFilter: 'blur(12px)',
          }}
        >
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            style={{ width: 7, height: 7, borderRadius: '50%', background: '#818cf8', flexShrink: 0 }}
          />
          <span style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: '0.68rem',
            color: 'rgba(255,255,255,0.55)',
          }}>
            brb, busy{' '}
            <span style={{ color: '#60a5fa' }}>shipping my code</span>
          </span>
        </motion.div>

        {/* Decorative squares */}
        {[
          { size: 36, top: '8%',  right: '9%',  rot: 15 },
          { size: 20, top: '18%', right: '22%', rot: 28 },
          { size: 14, bottom: '24%', left: '7%', rot: 8 },
        ].map((sq, i) => (
          <motion.div
            key={i}
            animate={{ rotate: [sq.rot, sq.rot + 9, sq.rot] }}
            transition={{ duration: 4 + i * 1.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: sq.top, right: sq.right, bottom: sq.bottom, left: sq.left,
              width: sq.size, height: sq.size,
              border: '1.5px solid rgba(129,140,248,0.16)', borderRadius: 2,
            }}
          />
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          color: 'rgba(255,255,255,0.18)', fontSize: '0.62rem',
          letterSpacing: '0.18em', textTransform: 'uppercase',
          fontFamily: "'JetBrains Mono', monospace", zIndex: 1,
        }}
      >
        scroll
        <div style={{ width: 1, height: 42, background: 'linear-gradient(to bottom, rgba(129,140,248,0.35), transparent)' }} />
      </motion.div>
    </section>
  );
}
