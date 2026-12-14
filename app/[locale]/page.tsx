import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppShell } from "@/app/components/layout/AppShell";
import PageContainer from "@/app/components/layout/PageContainer";
import { AboutSection } from "@/app/components/sections/AboutSection";
import { EducationSection } from "@/app/components/sections/EducationSection";
import { ExperienceSection } from "@/app/components/sections/ExperienceSection";
import { HeroSection } from "@/app/components/sections/HeroSection";
import { ProjectsSection } from "@/app/components/sections/ProjectsSection";
import { SkillsSection } from "@/app/components/sections/SkillsSection";
import { SectionPlaceholder } from "@/app/components/sections/SectionPlaceholder";
import { navItems } from "@/app/data/nav";

const remainingNavItems = navItems.filter(
  (item) =>
    item.id !== "about" &&
    item.id !== "experience" &&
    item.id !== "education" &&
    item.id !== "skills" &&
    item.id !== "projects",
);

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tNav = await getTranslations("Nav");
  const tShell = await getTranslations("Shell");

  return (
    <>
      <AppShell />
      <PageContainer>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        {remainingNavItems.map((item) => (
          <SectionPlaceholder
            key={item.id}
            id={item.id}
            title={tNav(item.id)}
            description={tShell("placeholder")}
          />
        ))}
      </PageContainer>
    </>
  );
}
