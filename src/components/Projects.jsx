import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { projects } from '../data/portfolio';
import { SectionLabel, sectionTitle, sectionSub } from './Terminal';

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [hovered, setHovered] = useState(null);

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 10vh, 8rem) clamp(1.5rem, 8vw, 10rem)',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <SectionLabel label="Work" />
      <h2 style={sectionTitle}>Projects</h2>
      <p style={sectionSub}>
        A selection of things I've built — from compliance-critical platforms to personal tools.
      </p>

      {/* Featured */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '1.2rem',
          marginBottom: '1.2rem',
        }}
      >
        {projects
          .filter((p) => p.featured)
          .map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <ProjectCard project={project} hovered={hovered === project.id} />
            </motion.div>
          ))}
      </div>

      {/* Regular */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1rem',
        }}
      >
        {projects
          .filter((p) => !p.featured)
          .map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <ProjectCard project={project} hovered={hovered === project.id} small />
            </motion.div>
          ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, hovered, small }) {
  return (
    <div
      style={{
        border: `1px solid ${hovered ? 'rgba(129,140,248,0.25)' : 'rgba(255,255,255,0.06)'}`,
        borderRadius: 12,
        padding: small ? '1.5rem' : '2rem',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-color 0.25s, background 0.25s, box-shadow 0.25s',
        background: hovered ? 'rgba(129,140,248,0.025)' : 'rgba(255,255,255,0.02)',
        boxShadow: hovered ? '0 0 40px rgba(129,140,248,0.05)' : 'none',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* gradient bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(to right, ${gradientColors(project.gradient)})`,
          opacity: hovered ? 1 : 0.4,
          transition: 'opacity 0.3s',
        }}
      />

      <div
        style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}
      >
        <h3
          style={{
            fontSize: small ? '1.1rem' : '1.3rem',
            fontWeight: 700,
            color: '#ffffff',
            margin: 0,
            letterSpacing: '-0.02em',
          }}
        >
          {project.title}
        </h3>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {project.url && (
            <LinkIcon href={project.url} title="View project">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
              </svg>
            </LinkIcon>
          )}
        </div>
      </div>

      <p
        style={{
          fontSize: '0.87rem',
          color: 'rgba(255,255,255,0.5)',
          lineHeight: 1.7,
          flex: 1,
          margin: '0 0 1.2rem',
        }}
      >
        {project.description}
      </p>

      {/* Metrics */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.2rem' }}>
        {project.metrics.map((m) => (
          <span
            key={m}
            style={{
              background: 'rgba(129,140,248,0.06)',
              border: '1px solid rgba(129,140,248,0.15)',
              borderRadius: 4,
              padding: '0.2rem 0.6rem',
              fontSize: '0.72rem',
              color: '#818cf8',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {m}
          </span>
        ))}
      </div>

      {/* Tech */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {project.tech.map((t) => (
          <span
            key={t}
            style={{
              fontSize: '0.72rem',
              color: 'rgba(255,255,255,0.35)',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function LinkIcon({ href, children, title }) {
  return (
    <a
      href={href}
      title={title}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        color: 'rgba(255,255,255,0.35)',
        transition: 'color 0.2s',
        display: 'flex',
        alignItems: 'center',
        padding: 4,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = '#60a5fa')}
      onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
    >
      {children}
    </a>
  );
}

function gradientColors(gradient) {
  const map = {
    'from-violet-500 to-cyan-500': '#8b5cf6, #06b6d4',
    'from-emerald-500 to-teal-500': '#10b981, #14b8a6',
    'from-orange-500 to-pink-500': '#f97316, #ec4899',
    'from-blue-500 to-purple-500': '#3b82f6, #a855f7',
  };
  return map[gradient] || '#818cf8, #60a5fa';
}
