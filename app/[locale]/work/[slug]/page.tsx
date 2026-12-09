import {notFound} from 'next/navigation';
import Link from 'next/link';
import {projects} from '../../../../content/projects';
import MediaPreview from '../../../../components/MediaPreview';

export default async function Page({params}:{params:Promise<{locale:string;slug:string}>}){
 const {locale,slug}=await params;
 if(locale!=='pt'&&locale!=='en')notFound();
 const project=projects.find(item=>item.slug===slug);
 if(!project)notFound();
 const pt=locale==='pt';
 return <main className="shell case-study"><header><Link className="brand" href={`/${locale}`}>LM_</Link><Link href={`/${locale==='pt'?'en':'pt'}/work/${slug}`}>{pt?'EN':'PT'}</Link></header><section className="section case-hero"><p className="eyebrow">CASE STUDY / {project.type}</p><h1>{project.title}</h1><p>{project[locale]}</p><div className="case-status mono">STATUS / {project.status}</div></section><section className="section case-media"><h2>{pt?'Project film':'Project film'}</h2><MediaPreview media={project.media} title={project.title} locale={locale}/></section><section className="section case-grid"><article><p className="eyebrow">01 / OVERVIEW</p><h2>{pt?'Contexto e problema':'Context & problem'}</h2><p>{project[locale]}</p></article><article><p className="eyebrow">02 / EVIDENCE BOUNDARY</p><h2>{pt?'O que está verificado':'What is verified'}</h2><p>{pt?'Detalhes de arquitetura, contribuição individual, resultados e recursos serão publicados somente após validação das fontes.':'Architecture, individual contribution, outcomes and resources will be published only after source validation.'}</p></article></section><section className="section case-grid"><article><p className="eyebrow">03 / NEXT SOURCE</p><h2>{pt?'Material necessário':'Required material'}</h2><p>{pt?'Repositório, documentação aprovada ou captura real do projeto.':'Repository, approved documentation or a real project capture.'}</p></article><article><p className="eyebrow">04 / RESOURCES</p><h2>{pt?'Recursos':'Resources'}</h2><p>{pt?'Nenhum recurso público verificado foi associado a este projeto.':'No verified public resource is associated with this project.'}</p></article></section><Link className="primary" href={`/${locale}#work`}>← {pt?'Projetos':'Work'}</Link></main>
}
