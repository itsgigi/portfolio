import { Analytics } from "@vercel/analytics/react";
import { About, Hero, Intro, Logos, Nav, Statement } from "./gallery/Top";
import { Cases, Dock, Duo, Engagement, Folder, Lab, Marquee, Numbers } from "./gallery/Middle";
import { Contact, Footer } from "./gallery/Bottom";
import { useReveal } from "./gallery/useReveal";

const App = () => {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <About />
        <Logos />
        <Statement />
        <Folder />
        <Cases />
        <Numbers />
        <Lab />
        <Dock />
        <Engagement />
        <Marquee />
        <Duo />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  );
};

export default App;
