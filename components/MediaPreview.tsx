import type {ProjectMedia} from '../content/projects';

export default function MediaPreview({media,title,locale}:{media:readonly ProjectMedia[];title:string;locale:'pt'|'en'}){
  const item=media[0];
  if(item?.kind==='video')return <video className="media-preview" controls preload="metadata" poster={item.poster} aria-label={`${title} preview`}><source src={item.src}/></video>;
  if(item?.kind==='image')return <img className="media-preview" src={item.src} alt={item.alt}/>;
  return <div className="media-preview media-preview-empty" role="img" aria-label={locale==='pt'?`Mídia de ${title} aguardando fonte verificada`:`${title} media awaiting a verified source`}><span>MEDIA / {locale==='pt'?'FONTE PENDENTE':'SOURCE PENDING'}</span></div>;
}
