import { setRequestLocale } from "next-intl/server";
import { Atmosphere } from "@/app/components/layout/Atmosphere";
import { AppShell } from "@/app/components/layout/AppShell";
import PageContainer from "@/app/components/layout/PageContainer";
import { SiteFooter } from "@/app/components/layout/SiteFooter";
import { Reveal } from "@/app/components/motion/Reveal";
import { AboutSection } from "@/app/components/sections/AboutSection";
import { ContactSection } from "@/app/components/sections/ContactSection";
import { EducationSection } from "@/app/components/sections/EducationSection";
import { ExperienceSection } from "@/app/components/sections/ExperienceSection";
import { HeroSection } from "@/app/components/sections/HeroSection";
import { PersonalSection } from "@/app/components/sections/PersonalSection";
import { ProjectsSection } from "@/app/components/sections/ProjectsSection";
import { SkillsSection } from "@/app/components/sections/SkillsSection";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Atmosphere />
      <AppShell />
      <PageContainer
        component="main"
        id="main-content"
        tabIndex={-1}
        sx={{ position: "relative", zIndex: 1, outline: "none", bgcolor: "transparent" }}
      >
        <HeroSection />
        <Reveal>
          <AboutSection />
        </Reveal>
        <Reveal>
          <ExperienceSection />
        </Reveal>
        <Reveal>
          <EducationSection />
        </Reveal>
        <Reveal>
          <SkillsSection />
        </Reveal>
        <Reveal>
          <ProjectsSection />
        </Reveal>
        <Reveal>
          <PersonalSection />
        </Reveal>
        <Reveal>
          <ContactSection />
        </Reveal>
      </PageContainer>
      <SiteFooter />
    </>
  );
}
