import { Footer, Newsletter } from "@/components/sites/drape-studio/closing";
import { About, Contact, Globe } from "@/components/sites/drape-studio/editorial";
import { ScrollMotion } from "@/components/sites/drape-studio/motion";
import { Hero, Industries, Intro, Navigation, Pillars, Scatter, Textures, Wordmark } from "@/components/sites/drape-studio/studio";
import styles from "@/components/sites/drape-studio/studio.module.css";

export default function Home() {
  return (
    <div className={styles.site}>
      <ScrollMotion />
      <Intro />
      <Navigation />
      <main>
        <Hero />
        <Pillars />
        <Globe />
        <Contact />
        <About />
        <Wordmark />
        <Scatter />
        <Textures />
        <Industries />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
