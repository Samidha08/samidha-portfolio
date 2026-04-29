import { useState } from 'react';
import Nav from './components/Nav';
import ParticleGrid from './components/ParticleGrid';
import Hero from './components/Hero';
import Terminal from './components/Terminal';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Loader from './components/Loader';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Loader onDone={() => setLoaded(true)} />
      {loaded && (
        <div style={{ background: '#05050f', minHeight: '100vh', color: '#fff' }}>
          <ParticleGrid />
          <Nav />
          <main>
            <Hero />
            <Skills />
            <Experience />
            <Projects />
            <Contact />
          </main>
          <Terminal />
        </div>
      )}
    </>
  );
}
