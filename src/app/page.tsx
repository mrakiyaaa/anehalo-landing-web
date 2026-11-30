import { Download } from "@/components/Download";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { FloatingNav } from "@/components/FloatingNav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Shortcuts } from "@/components/Shortcuts";
import { Steps } from "@/components/Steps";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <FloatingNav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Steps />
        <Features />
        <Shortcuts />
        <Download />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
