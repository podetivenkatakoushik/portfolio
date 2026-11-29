import React, { Suspense, lazy } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';

const BackgroundAnimation = lazy(() => import('./BackgroundAnimation'));
const About = lazy(() => import('./About'));
const Skills = lazy(() => import('./Skills'));
const Projects = lazy(() => import('./Projects'));
const Research = lazy(() => import('./Research'));
const Certifications = lazy(() => import('./Certifications'));
const Achievements = lazy(() => import('./Achievements'));
const Education = lazy(() => import('./Education'));
const Contact = lazy(() => import('./Contact'));
const Footer = lazy(() => import('./Footer'));

function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans selection:bg-brand-blue/30 selection:text-white relative">
      <Suspense fallback={null}>
        <BackgroundAnimation />
      </Suspense>
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={null}>
            <About />
            <Skills />
            <Projects />
            <Research />
            <Certifications />
            <Achievements />
            <Education />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}

export default App;
