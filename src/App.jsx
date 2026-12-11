/*
  The Maria Era — homepage

  Each section lives in its own file under src/components/.
  Open one file to change that part of the page:

    Navbar.jsx          wordmark and links
    Hero.jsx            opening statement and portrait
    Pillars.jsx         5W to Freedom
    About.jsx           Maria's story
    Coaching.jsx        ways to work together
    Testimonials.jsx    client words
    Connect.jsx         discovery call
    Footer.jsx          the closing line

  Photos go in public/images/. Use them like this:
    <img src="/images/portrait.jpg" alt="Maria Birco" />
*/

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Pillars from "./components/Pillars.jsx";
import About from "./components/About.jsx";
import Coaching from "./components/Coaching.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Connect from "./components/Connect.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="page-wash flex min-h-dvh flex-col bg-ivory font-sans text-navy">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Pillars />
        <About />
        <Coaching />
        <Testimonials />
        <Connect />
      </main>
      <Footer />
    </div>
  );
}
