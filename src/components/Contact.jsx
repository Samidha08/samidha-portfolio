import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personal } from '../data/portfolio';
import { SectionLabel, sectionTitle, sectionSub } from './Terminal';

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hey Samidha — from ${form.name}`);
    const body = encodeURIComponent(`Hi Samidha,\n\n${form.message}\n\nBest,\n${form.name}\n${form.email}`);
    window.open(`mailto:${personal.email}?subject=${subject}&body=${body}`, '_blank');
    setSent(true);
  };

  const socials = [
    {
      label: 'GitHub',
      url: personal.github,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.11-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.005 2.04.138 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.56 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      url: personal.linkedin,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.44v6.3zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45C23.2 24 24 23.22 24 22.27V1.73C24 .77 23.2 0 22.22 0z" />
        </svg>
      ),
    },
    {
      label: 'Twitter',
      url: personal.twitter,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 10vh, 8rem) clamp(1.5rem, 8vw, 10rem)',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <SectionLabel label="Get in touch" />
      <h2 style={sectionTitle}>Contact</h2>
      <p style={sectionSub}>
        Building something interesting? Let's talk.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '3rem',
          maxWidth: 900,
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p
            style={{
              fontSize: '0.95rem',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.8,
              marginBottom: '2rem',
            }}
          >
            I'm open to senior frontend roles, design-system consulting, and interesting
            open-source collaborations. My inbox is always open.
          </p>

          <a
            href={`mailto:${personal.email}`}
            style={{
              display: 'block',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '1rem',
              color: '#818cf8',
              textDecoration: 'none',
              marginBottom: '2.5rem',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.7')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
          >
            {personal.email}
          </a>

          <div style={{ display: 'flex', gap: '1rem' }}>
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, color: '#818cf8' }}
                title={s.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 44,
                  height: 44,
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: 'rgba(255,255,255,0.5)',
                  transition: 'color 0.2s, border-color 0.2s',
                  textDecoration: 'none',
                }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                background: 'rgba(129,140,248,0.05)',
                border: '1px solid rgba(129,140,248,0.2)',
                borderRadius: 10,
                padding: '2rem',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>✓</div>
              <p style={{ color: '#818cf8', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.9rem' }}>
                Message received!
              </p>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.82rem', marginTop: 4 }}>
                I'll get back to you soon.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { name: 'name', placeholder: 'Your name', type: 'text' },
                { name: 'email', placeholder: 'your@email.com', type: 'email' },
              ].map((field) => (
                <input
                  key={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  required
                  value={form[field.name]}
                  onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(96,165,250,0.4)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
                />
              ))}
              <textarea
                placeholder="What's on your mind?"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(96,165,250,0.4)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(129,140,248,0.2)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: '0.85rem',
                  background: 'rgba(129,140,248,0.1)',
                  border: '1px solid rgba(129,140,248,0.35)',
                  borderRadius: 6,
                  color: '#818cf8',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.82rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
              >
                Send Message
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: '6rem',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.72rem',
            color: 'rgba(255,255,255,0.2)',
          }}
        >
          © 2024 Samidha Powar
        </span>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.72rem',
            color: 'rgba(255,255,255,0.2)',
          }}
        >
          Built with React · Framer Motion
        </span>
      </div>
    </section>
  );
}

const inputStyle = {
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 6,
  padding: '0.75rem 1rem',
  color: 'rgba(255,255,255,0.8)',
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: '0.82rem',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box',
  transition: 'border-color 0.2s',
};
