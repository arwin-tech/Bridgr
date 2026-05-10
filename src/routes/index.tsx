import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { ProblemSolution } from "@/components/landing/ProblemSolution";
import { MicroInternships } from "@/components/landing/MicroInternships";
import { AIRoadmap } from "@/components/landing/AIRoadmap";
import { Networking } from "@/components/landing/Networking";
import { NoExperience } from "@/components/landing/NoExperience";
import { Persona } from "@/components/landing/Persona";
import { EmpathyMap } from "@/components/landing/EmpathyMap";
import { CustomerJourney } from "@/components/landing/CustomerJourney";
import { Dashboard } from "@/components/landing/Dashboard";
import { Testimonials } from "@/components/landing/Testimonials";
import { Footer } from "@/components/landing/Footer";
import { ChatbotPopup } from "@/components/landing/ChatbotPopup";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bridgr — Bridging students to real-world opportunities" },
      { name: "description", content: "Bridgr helps UAE university students find internships, micro-internships, AI career guidance, and student networking. Get experience before you get hired." },
      { property: "og:title", content: "Bridgr — Launch Your Career Before Graduation" },
      { property: "og:description", content: "Internships, micro-internships, AI career guidance, and student networking — built for UAE university students." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <MicroInternships />
        <AIRoadmap />
        <Networking />
        <NoExperience />
        <Persona />
        <EmpathyMap />
        <CustomerJourney />
        <Dashboard />
        <Testimonials />
      </main>
      <Footer />
      <ChatbotPopup />
    </div>
  );
}
