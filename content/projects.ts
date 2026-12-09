export type ProjectMedia={kind:'image'|'video';src:string;poster?:string;alt:string};
export const projects = [
 {slug:'fraud-detection',title:'AI Fraud Detection',pt:'Detecção de Pix Smurfing e Card Testing.',en:'Pix Smurfing and Card Testing detection.',type:'AI / RISK / DATA',status:'SOURCE REVIEW',mediaSlot:'video',media:[] as ProjectMedia[]},
 {slug:'unisenai',title:'UniSENAI Platform',pt:'Gestão e divulgação de projetos de extensão.',en:'Management and discovery of academic extension projects.',type:'PRODUCT / PLATFORM',status:'SOURCE REVIEW',mediaSlot:'capture',media:[] as ProjectMedia[]},
 {slug:'fieldops',title:'FieldOps',pt:'Sistema de gestão operacional.',en:'Field operations management system.',type:'BACKEND / CLOUD',status:'SOURCE REVIEW',mediaSlot:'capture',media:[] as ProjectMedia[]}
] as const;
export type Locale='pt'|'en';
