import React, { useState } from 'react';
import { ThemeProvider } from './components/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { TechStack } from './components/TechStack';
import { Contact } from './components/Contact';
import { NeuralBackground } from './components/NeuralBackground';
import { LoadingScreen } from './components/LoadingScreen';

function AppContent() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <div
        className="min-h-screen relative overflow-x-hidden"
        style={{
          background: 'var(--pg-bg)',
          color: 'var(--pg-text)',
          fontFamily: 'Inter, sans-serif',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.5s ease, background-color 0.35s ease, color 0.35s ease',
        }}
      >
        <NeuralBackground />
        <div className="relative z-10">
          <Navbar />
          <Hero />
          <About />
          <Experience />
          <Projects />
          <TechStack />
          <Contact />
        </div>
      </div>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
