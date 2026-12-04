import Nav from "@/components/sketch/Nav";
import Hero from "@/components/sketch/Hero";
import GtmLab from "@/components/gtm-lab/GtmLab";
import OffTheClock from "@/components/sketch/OffTheClock";
import NumbersRun from "@/components/sketch/NumbersRun";
import Events from "@/components/sketch/Events";
import Projects from "@/components/sketch/Projects";
import SayHi from "@/components/sketch/SayHi";
import { PencilDefs } from "@/components/sketch/shared";

const Index = () => (
  <div className="bg-[var(--paper)] text-neutral-900 overflow-x-hidden">
    <PencilDefs />
    <Nav />
    <main>
      <Hero />
      <GtmLab />
      <OffTheClock />
      <NumbersRun />
      <Events />
      <Projects />
      <SayHi />
    </main>
  </div>
);

export default Index;
