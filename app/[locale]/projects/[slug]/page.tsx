import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Atmosphere } from "@/app/components/layout/Atmosphere";
import { AppShell } from "@/app/components/layout/AppShell";
import PageContainer from "@/app/components/layout/PageContainer";
import { ProjectDetail } from "@/app/components/sections/ProjectDetail";
import { getProjectBySlug, projects } from "@/app/data/projects";
import { routing } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "Projects" });
  const itemPath = project.messageKey.replace(/^Projects\./, "");
  return {
    title: `${t(`${itemPath}.name`)} · Jordy Nicholas`,
    description: t(`${itemPath}.description`),
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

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
        <ProjectDetail project={project} />
      </PageContainer>
    </>
  );
}
