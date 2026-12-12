import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Focus from "./components/Focus";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Marquee from "./components/Marquee";
import ScrollProgress from "./components/ScrollProgress";
import SmoothScroll from "./components/SmoothScroll";
import Stats from "./components/Stats";
import Skills from "./components/Skills";

const App = () => (
  <>
    <a
      href="#experience"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-zinc-900 focus:px-3 focus:py-2 focus:text-white"
    >
      Skip to content
    </a>
    <SmoothScroll />
    <ScrollProgress />
    <Header />
    <main>
      <Hero />
      <Marquee />
      <Stats />
      <Experience />
      <Focus />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
