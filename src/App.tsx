import { Analytics } from "@vercel/analytics/react";
import Hero from "./sections/Hero";
import About from "./sections/About";
import { Lab, SelectedWork } from "./sections/Work";
import Services from "./sections/Services";
import Contact from "./sections/Contact";
import Dock from "./swarm/Dock";
import Motion from "./motion/Motion";

const App = () => (
  <>
    <main>
      <Hero />
      <SelectedWork />
      <Services />
      <About />
      <Lab />
      <Contact />
    </main>
    <Dock />
    <Motion />
    <Analytics />
  </>
);

export default App;
