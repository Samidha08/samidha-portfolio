import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../data/portfolio';
import { SectionLabel, sectionTitle, sectionSub } from './Terminal';

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 10vh, 8rem) clamp(1.5rem, 8vw, 10rem)',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <SectionLabel label="Expertise" />
      <h2 style={sectionTitle}>Tech Stack</h2>
      <p style={sectionSub}>
        Tools and technologies I use to build fast, scalable, beautiful interfaces.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1rem',
        }}
      >
        {skills.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: gi * 0.07 }}
          >
            <SkillCard group={group} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function SkillCard({ group }) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 10,
        padding: '1.4rem',
        transition: 'border-color 0.2s, background 0.2s',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(129,140,248,0.2)';
        e.currentTarget.style.background = 'rgba(129,140,248,0.03)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
        e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
      }}
    >
      <p
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.68rem',
          color: '#818cf8',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          margin: '0 0 1rem',
        }}
      >
        {group.category}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {group.items.map((item) => (
          <span
            key={item}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 4,
              padding: '0.25rem 0.65rem',
              fontSize: '0.78rem',
              color: 'rgba(255,255,255,0.7)',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
