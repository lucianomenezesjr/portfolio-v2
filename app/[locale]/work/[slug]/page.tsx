import {notFound} from 'next/navigation';
import {projectBySlug} from '../../../../content/projects-data';
import ProjectCaseStudy from '../../../../components/projects/ProjectCaseStudy';

export default async function Page({params}:{params:Promise<{locale:string;slug:string}>}) {
  const {locale, slug} = await params;
  if (locale !== 'pt' && locale !== 'en') notFound();
  const project = projectBySlug(slug);
  if (!project) notFound();
  return <ProjectCaseStudy project={project} locale={locale}/>;
}
