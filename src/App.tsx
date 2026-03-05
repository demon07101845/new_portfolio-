import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Experiences from './components/Experiences';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    let movementTimeout: NodeJS.Timeout;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsMoving(true);

      clearTimeout(movementTimeout);
      movementTimeout = setTimeout(() => {
        setIsMoving(false);
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(movementTimeout);
    };
  }, []);

  return (
    <div className="min-h-screen cursor-none">
      {/* Global Dynamic Cursor */}
      <div
        className="fixed w-8 h-8 border-2 border-blue-400 rounded-full pointer-events-none z-50 transition-opacity duration-300"
        style={{
          left: `${mousePosition.x - 16}px`,
          top: `${mousePosition.y - 16}px`,
          opacity: isMoving ? 1 : 0.3,
        }}
      ></div>

      {/* Cursor Glow Effect */}
      <div
        className="fixed w-24 h-24 bg-blue-600/20 rounded-full blur-2xl pointer-events-none z-40 transition-opacity duration-300"
        style={{
          left: `${mousePosition.x - 48}px`,
          top: `${mousePosition.y - 48}px`,
          opacity: isMoving ? 0.6 : 0.2,
        }}
      ></div>

      {/* Cursor Inner Dot */}
      <div
        className="fixed w-2 h-2 bg-blue-400 rounded-full pointer-events-none z-50 transition-opacity duration-300"
        style={{
          left: `${mousePosition.x - 4}px`,
          top: `${mousePosition.y - 4}px`,
          opacity: isMoving ? 1 : 0.5,
        }}
      ></div>

      <Hero />
      <About />
      <Experiences />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
