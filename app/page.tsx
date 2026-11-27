import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Art } from "@/components/Art";
import { Stays } from "@/components/Stays";
import { HowItWorks } from "@/components/HowItWorks";
import { StayingIn } from "@/components/StayingIn";
import { Agenda } from "@/components/Agenda";
import { Pace } from "@/components/Pace";
import { GuestNotes } from "@/components/GuestNotes";
import { Invitation } from "@/components/Invitation";
import { MotionPrefs } from "@/components/MotionPrefs";

export default function Home() {
  return (
    <MotionPrefs>
      <a href="#request" className="skip-link">
        Skip to the stay request form
      </a>
      <Nav />
      <main>
        <Hero />
        <Art />
        <Stays />
        <HowItWorks />
        <StayingIn />
        <Agenda />
        <Pace />
        <GuestNotes />
        <Invitation />
      </main>
    </MotionPrefs>
  );
}
