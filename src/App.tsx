import Starfield from "./components/Starfield";
import NavBar from "./components/NavBar";
import Landing from "./components/Landing";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative bg-space text-white font-sans min-h-screen">
      <Starfield />
      <NavBar />
      <main className="relative">
        <Landing />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
