import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experiences from './components/Experiences';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="w-full">
      <Hero />
      <Experiences />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}
