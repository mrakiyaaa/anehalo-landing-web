import { Download } from "@/components/Download";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Shortcuts } from "@/components/Shortcuts";
import { Steps } from "@/components/Steps";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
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
