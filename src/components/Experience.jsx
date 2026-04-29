import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experience } from '../data/portfolio';
import { SectionLabel, sectionTitle, sectionSub } from './Terminal';

export default function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [active, setActive] = useState(0);

  return (
    <section
      id="experience"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 10vh, 8rem) clamp(1.5rem, 8vw, 10rem)',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <SectionLabel label="Career" />
      <h2 style={sectionTitle}>Experience</h2>
      <p style={sectionSub}>
        Where I've worked and what I've built along the way.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(180px, 220px) 1fr',
          gap: '0 3rem',
          maxWidth: 900,
        }}
        className="exp-grid"
      >
        {/* Company tabs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {experience.map((job, i) => (
            <button
              key={job.id}
              onClick={() => setActive(i)}
              style={{
                background: active === i ? 'rgba(129,140,248,0.07)' : 'none',
                border: 'none',
                borderLeft: `2px solid ${active === i ? '#818cf8' : 'rgba(255,255,255,0.08)'}`,
                padding: '0.85rem 1.2rem',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.2s',
                borderRadius: '0 4px 4px 0',
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.82rem',
                  color: active === i ? '#818cf8' : 'rgba(255,255,255,0.5)',
                  transition: 'color 0.2s',
                  fontWeight: active === i ? 600 : 400,
                }}
              >
                {job.company}
              </div>
              <div
                style={{
                  fontSize: '0.7rem',
                  color: 'rgba(255,255,255,0.25)',
                  marginTop: 2,
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {job.period}
              </div>
            </button>
          ))}
        </div>

        {/* Content */}
        <motion.div
          key={active}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          style={{ paddingTop: '0.5rem' }}
        >
          <h3
            style={{
              fontSize: '1.3rem',
              fontWeight: 700,
              color: '#fff',
              margin: '0 0 0.2rem',
              letterSpacing: '-0.02em',
            }}
          >
            {experience[active].role}
          </h3>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.8rem',
              color: '#60a5fa',
              margin: '0 0 1.2rem',
            }}
          >
            @ {experience[active].company} · {experience[active].period}
          </p>
          <p
            style={{
              fontSize: '0.9rem',
              color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.75,
              margin: '0 0 1.4rem',
            }}
          >
            {experience[active].description}
          </p>

          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {experience[active].highlights.map((h, i) => (
              <li
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.7rem',
                  fontSize: '0.87rem',
                  color: 'rgba(255,255,255,0.65)',
                  lineHeight: 1.6,
                }}
              >
                <span style={{ color: '#60a5fa', marginTop: 3, flexShrink: 0 }}>▸</span>
                {h}
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {experience[active].tech.map((t) => (
              <span
                key={t}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 4,
                  padding: '0.2rem 0.6rem',
                  fontSize: '0.72rem',
                  color: 'rgba(255,255,255,0.45)',
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
