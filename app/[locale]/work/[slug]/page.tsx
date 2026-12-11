import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projectBySlug } from "../../../../content/projects-data";
import ProjectCaseStudy from "../../../../components/projects/ProjectCaseStudy";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  const language = locale === "en" ? "en" : "pt";
  return {
    title: project.seo?.title[language] ?? project.title[language],
    description:
      project.seo?.description[language] ?? project.summary[language],
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (locale !== "pt" && locale !== "en") notFound();
  const project = projectBySlug(slug);
  if (!project) notFound();
  const next = project.next ? projectBySlug(project.next) : undefined;
  return <ProjectCaseStudy project={project} locale={locale} next={next} />;
}
