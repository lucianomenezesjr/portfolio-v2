import {notFound} from 'next/navigation';
import Portfolio from '../../components/Portfolio';
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(locale!=='pt'&&locale!=='en')notFound();return <Portfolio locale={locale}/>}
