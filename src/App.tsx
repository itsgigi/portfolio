import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { About, DeckZone, Logos, Nav, Statement } from "./gallery/Top";
import {
  Cases,
  Process,
  Finale,
  Folder,
  Lab,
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
        <Process />
        {/* "The work, measured" (Numbers) is hidden for now: put <Numbers /> back here to show it */}
        <Lab />
        <Spotlight />
        <Finale />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  );
};

export default App;
