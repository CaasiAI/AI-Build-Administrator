import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SaasCritique } from "@/components/SaasCritique";
import { NewModel } from "@/components/NewModel";
import { ThreeWays } from "@/components/ThreeWays";
import { Architecture } from "@/components/Architecture";
import { Ownership } from "@/components/Ownership";
import { Economics } from "@/components/Economics";
import { Governance } from "@/components/Governance";
import { Manifesto } from "@/components/Manifesto";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main className="relative">
        <Hero />
        <SaasCritique />
        <NewModel />
        <ThreeWays />
        <Architecture />
        <Ownership />
        <Economics />
        <Governance />
        <Manifesto />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
