import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { About, DeckZone, Logos, Nav, Statement } from "./gallery/Top";
import { Cases, Engagement, Finale, Folder, Lab, Numbers } from "./gallery/Middle";
import { Contact, Footer } from "./gallery/Bottom";
import { initMotion } from "./gallery/motion";

const App = () => {
  useEffect(() => initMotion(), []);
  return (
    <>
      <Nav />
      <main>
        <DeckZone />
        <About />
        <Logos />
        <Statement />
        <Folder />
        <Cases />
        <Numbers />
        <Lab />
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
