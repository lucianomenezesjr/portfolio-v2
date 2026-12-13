import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Luciano Menezes Júnior | Software Developer', description: 'Backend, software architecture and applied AI.' };
export default function Layout({children}: {children: React.ReactNode}) {return <html lang="pt-BR" suppressHydrationWarning><body>{children}</body></html>}
