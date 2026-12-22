/*
  The Maria Era homepage.

  Each section lives in its own file under src/components/:

    Navbar.jsx     wordmark and links
    Hero.jsx       opening statement and discovery call
    Pillars.jsx    5Ws to Freedom
    About.jsx      Share Maria's Story
    Coaching.jsx   ways to work together
    Connect.jsx    discovery call
    Footer.jsx     the closing line
    AmbientAudio.jsx  quiet looping jazz and the corner sound control

  Photos go in public/images/. Audio goes in public/audio/.
*/

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Pillars from "./components/Pillars.jsx";
import About from "./components/About.jsx";
import Coaching from "./components/Coaching.jsx";
import Connect from "./components/Connect.jsx";
import Footer from "./components/Footer.jsx";
import AmbientAudio from "./components/AmbientAudio.jsx";

export default function App() {
  return (
    <div className="page-shell flex min-h-dvh flex-col bg-ivory-bright font-sans text-navy">
      <AmbientAudio />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Pillars />
        <About />
        <Coaching />
        <Connect />
      </main>
      <Footer />
    </div>
  );
}
