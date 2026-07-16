import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SignalMarquee } from "@/components/SignalMarquee";
import { MentorSection } from "@/components/MentorSection";
import { MockInterview } from "@/components/MockInterview";
import { HowItWorks } from "@/components/HowItWorks";
import { ResumeReview } from "@/components/ResumeReview";
import { ResumeProcess } from "@/components/ResumeProcess";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SignalMarquee />
        <MentorSection />
        <MockInterview />
        <HowItWorks />
        <ResumeReview />
        <ResumeProcess />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
