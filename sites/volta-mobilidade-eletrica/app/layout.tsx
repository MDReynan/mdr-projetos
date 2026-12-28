import type { Metadata } from 'next';
import './globals.css';

const origin = 'https://volta-mobilidade-eletrica.orangelute1.chatgpt.site';
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: 'VOLTA — O futuro da mobilidade',
  description: 'Explore, descubra e compare bicicletas elétricas. Uma nova maneira de se movimentar. Vitrine demonstrativa.',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico', sizes: '48x48' }],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'VOLTA — Mobilidade elétrica',
    url: origin,
    title: 'VOLTA — Seu próximo caminho começa aqui.',
    description: 'Explore modelos, compare bicicletas e encontre uma nova maneira de se movimentar.',
    images: [{ url: '/images/volta-share.jpg', width: 1200, height: 630, alt: 'VOLTA — Seu próximo caminho começa aqui.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VOLTA — Seu próximo caminho começa aqui.',
    description: 'Explore modelos, compare bicicletas e encontre uma nova maneira de se movimentar.',
    images: ['/images/volta-share.jpg'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
