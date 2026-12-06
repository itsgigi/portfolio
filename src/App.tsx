import { Analytics } from "@vercel/analytics/react";
import Nav from "./apple/Nav";
import Hero from "./apple/Hero";
import Numbers from "./apple/Numbers";
import Work from "./apple/Work";
import { Process, Services } from "./apple/Services";
import About from "./apple/About";
import Lab from "./apple/Lab";
import Contact from "./apple/Contact";
import Footer from "./apple/Footer";
import { useReveal } from "./apple/useReveal";

const App = () => {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Numbers />
        <Work />
        <Services />
        <Process />
        <About />
        <Lab />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  );
};

export default App;
