import { createHash } from "node:crypto";
import CurtainWrapper from "@/components/CurtainWrapper";
import { HeroSection } from "@/components/HeroSection";
import FloatingNotes from "@/components/FloatingNotes";
import PolaroidScatter from "@/components/PolaroidScatter";
import MagazineSection from "@/components/MagazineSection";
import ParallaxGallery from "@/components/ParallaxGallery";
import ScratchSection from "@/components/ScratchSection";
import BadgeSection from "@/components/BadgeSection";
import { SITE_CONFIG } from "@/config/customize";

function configHash(data: unknown) {
  return createHash("sha1").update(JSON.stringify(data)).digest("hex").slice(0, 8);
}

export default function HomePage() {
  const birthdayVer = configHash({
    birth: SITE_CONFIG.person.birthDateIsoIST,
    reveal: SITE_CONFIG.section1Reveal,
  });
  const lastVer = configHash(SITE_CONFIG.section8Messages);

  return (
    <CurtainWrapper>
      <div
        id="main-scroll-container"
        className="w-full max-w-[100vw] overflow-x-clip bg-zinc-50 dark:bg-black select-none"
      >
        <section
          id="section-1"
          className="h-[100dvh] min-h-[100dvh] w-full snap-start snap-always shrink-0 overflow-hidden relative z-10"
        >
          <iframe
            key={birthdayVer}
            src={`/birthday.html?v=${birthdayVer}`}
            title="Birthday Reveal"
            className="w-full h-full border-none block"
            allow="autoplay"
          />
        </section>

        <section
          id="section-2"
          className="h-[100dvh] min-h-[100dvh] w-full snap-start snap-always shrink-0 overflow-hidden relative z-10"
        >
          <HeroSection />
        </section>

        <section
          id="section-3"
          className="h-[100dvh] min-h-[100dvh] w-full snap-start snap-always shrink-0 overflow-hidden relative z-10"
        >
          <FloatingNotes />
          <PolaroidScatter />
        </section>

        <section
          id="section-4"
          className="h-[100dvh] min-h-[100dvh] w-full snap-start snap-always shrink-0 overflow-hidden relative z-10"
        >
          <MagazineSection />
        </section>

        <section
          id="section-5"
          className="w-full shrink-0 relative z-10 bg-black"
        >
          <ParallaxGallery />
        </section>

        <section
          id="section-6"
          className="h-[100dvh] min-h-[100dvh] w-full snap-start snap-always shrink-0 overflow-hidden relative z-10"
        >
          <ScratchSection />
        </section>

        <section
          id="section-7"
          className="h-[100dvh] min-h-[100dvh] w-full snap-start snap-always shrink-0 overflow-hidden relative z-10"
        >
          <BadgeSection />
        </section>

        <section
          id="section-8"
          className="h-[100dvh] min-h-[100dvh] w-full snap-start snap-always shrink-0 overflow-hidden relative z-10"
        >
          <iframe
            key={lastVer}
            src={`/last.html?v=${lastVer}`}
            title="Birthday Finale Message"
            className="w-full h-full border-none block"
            allow="autoplay"
          />
        </section>
      </div>
    </CurtainWrapper>
  );
}
