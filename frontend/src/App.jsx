import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import { BackgroundGears } from "./components/Mechanics";
import ScrollProgress from "./components/ScrollProgress";
import SmoothScroll from "./components/SmoothScroll";
import Stats from "./components/Stats";
import Systems from "./components/Systems";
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
    <BackgroundGears />
    <ScrollProgress />
    <Header />
    <main>
      <Hero />
      <Stats />
      <Experience />
      <Systems />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
