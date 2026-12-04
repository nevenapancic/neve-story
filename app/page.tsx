import About from './components/About';
import Contact from './components/Contact';
import Education from './components/Education';
import Header from './components/Header';
import Hero from './components/Hero';
import Research from './components/Research';
import RevealController from './components/RevealController';
import Skills from './components/Skills';
import Software from './components/Software';
import Transect from './components/Transect';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Transect />
        <Research />
        <Software />
        <Education />
        <Skills />
        <About />
      </main>
      <Contact />
      <RevealController />
    </>
  );
}
