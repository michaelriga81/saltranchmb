import { Hero } from "../components/Hero";
import { LogoBar } from "../components/LogoBar";
import { About } from "../components/About";
import { Team } from "../components/Team";
import { DecemberSpecials } from "../components/DecemberSpecials";
import { Services } from "../components/Services";
import { Memberships } from "../components/Memberships";
import { Reviews } from "../components/Reviews";
import { Financing } from "../components/Financing";

export function HomePage() {
  return (
    <main>
      <Hero />
      <LogoBar />
      <About />
      <Team />
      <DecemberSpecials />
      <Services />
      <Memberships />
      <Reviews />
      <Financing />
    </main>
  );
}
