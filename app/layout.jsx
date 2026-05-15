import { Orbitron, Rajdhani, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '/components/Navbar';
import Footer from '/components/Footer';
import AmbientBackground from '/components/AmbientBackground';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
});
const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-rajdhani',
  display: 'swap',
});
const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['300', '400'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: 'NELITE Global — Digital Twin & Simulation Systems',
  description:
    'NELITE Global builds AI-powered digital twin systems, simulation platforms, and integrated web & mobile solutions for Healthcare, Oil & Gas, Manufacturing, Logistics, Smart Cities, and Aviation.',
  keywords: ['digital twin', 'AI simulation', 'healthcare technology', 'smart city', 'oil and gas', 'manufacturing', 'logistics', 'aviation', 'NELITE Global'],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${rajdhani.variable} ${ibmMono.variable}`}
    >
      <body className="bg-n-bg text-n-white font-rajdhani antialiased">
        <AmbientBackground />
        <Navbar />
        <main className="relative z-10 min-h-screen pt-[72px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}