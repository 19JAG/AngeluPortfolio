import Head from 'next/head';
import '../styles/style.css'; 

export const metadata = {
  title: 'Angelu Gascon - UI/UX Designer | Portfolio & Services',
  description: 'Professional UI/UX Designer Angelu Gascon specializing in user-centered interfaces, web design, and front-end development. 3+ years experience creating impactful digital experiences.',
  keywords: 'UI/UX Designer, Web Design, Frontend Developer, User Experience, Interface Design, Portfolio',
  openGraph: {
    type: 'website',
    title: 'Angelu Gascon - UI/UX Designer Portfolio',
    description: 'Professional UI/UX Designer specializing in user-centered interfaces and impactful digital experiences. View portfolio and services.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        {/* Recommended: Import custom fonts using Google Fonts link or the Next.js Font module */}
        <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;700&family=Raleway:wght@800;900&display=swap" rel="stylesheet" />
      </Head>
      <body>
        {children}
      </body>
    </html>
  );
}