import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { WhyCycles } from "@/components/sections/WhyCycles";
import { Features } from "@/components/sections/Features";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Showcase } from "@/components/sections/Showcase";
import { Privacy } from "@/components/sections/Privacy";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <span id="top" />
      <Hero />
      <TrustBar />
      <WhyCycles />
      <div className="divider" />
      <Features />
      <div className="divider" />
      <HowItWorks />
      <div className="divider" />
      <Showcase />
      <div className="divider" />
      <Privacy />
      <div className="divider" />
      <Faq />
      <FinalCta />
    </>
  );
}
