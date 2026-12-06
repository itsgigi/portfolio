import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { About, DeckZone, Logos, Nav, Statement } from "./gallery/Top";
import {
  Cases,
  Engagement,
  Finale,
  Folder,
  Lab,
  Numbers,
  Spotlight,
} from "./gallery/Middle";
import { Contact, Footer } from "./gallery/Bottom";
import { initMotion } from "./gallery/motion";

const App = () => {
  useEffect(() => initMotion(), []);
  return (
    <>
      <Nav />
      <main>
        <DeckZone>
          <Folder />
        </DeckZone>
        <About />
        <Logos />
        <Statement />
        <Cases />
        <Numbers />
        <Lab />
        <Spotlight />
        <Engagement />
        <Finale />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  );
};

export default App;
