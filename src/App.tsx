import { Analytics } from "@vercel/analytics/react";
import Nav from "./apple/Nav";
import Hero from "./apple/Hero";
import Statement from "./apple/Statement";
import Numbers from "./apple/Numbers";
import Work from "./apple/Work";
import Services from "./apple/Services";
import Steps from "./apple/Steps";
import Stack from "./apple/Stack";
import About from "./apple/About";
import Lab from "./apple/Lab";
import Faq from "./apple/Faq";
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
        <Statement />
        <Numbers />
        <Work />
        <Services />
        <Steps />
        <Stack />
        <About />
        <Lab />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  );
};

export default App;
