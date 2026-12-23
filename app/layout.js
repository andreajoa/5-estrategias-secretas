import './globals.css';

export const metadata = {
  metadataBase: new URL('https://5-estrategias.neuromargareth.com.br'),
  title: '5 Estratégias para Comunicação no Autismo | Margareth Almeida',
  description: 'Apostila prática para famílias, educadores e profissionais ampliarem a comunicação com respeito, previsibilidade e aplicação diária.',
  keywords: ['como estimular a comunicação de criança autista', 'estratégias de comunicação no autismo', 'apostila comunicação autismo para pais', 'CAA comunicação alternativa em casa', 'criança autista não verbal o que fazer', 'material para professor de aluno autista'],
  authors: [{ name: 'Margareth Almeida', url: 'https://neuromargareth.com.br/' }],
  creator: 'Margareth Almeida',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'pt_BR', url: '/', siteName: 'Margareth Almeida — Neuropsicopedagoga', title: '5 Estratégias para Comunicação no Autismo', description: 'Apostila prática com fichas, checklists, scripts e plano de 30 dias para apoiar a comunicação de pessoas autistas.' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return <html lang="pt-BR"><body>{children}<script defer src="/campanha-v2.js" data-pixel="1913379036341918" /></body></html>;
}
