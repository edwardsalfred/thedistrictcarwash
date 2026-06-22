import { Hero } from "./sections/Hero";
import { Services } from "./sections/Services";
import { Pricing } from "./sections/Pricing";
import { Process } from "./sections/Process";
import { WhileYouWait } from "./sections/WhileYouWait";
import { Gallery } from "./sections/Gallery";
import { Owner } from "./sections/Owner";
import { Location } from "./sections/Location";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Nav } from "./sections/Nav";

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Nav />
      <Hero />
      <Services />
      <Process />
      <WhileYouWait />
      <Pricing />
      <Gallery />
      <Owner />
      <Location />
      <Contact />
      <Footer />
    </div>
  );
}
