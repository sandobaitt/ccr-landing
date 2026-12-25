import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import localFont from "next/font/local";
import "@/app/globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BrandLoader, introScript } from "@/components/BrandLoader";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ScheduleTicker } from "@/components/ScheduleTicker";
import { RoamingChrist } from "@/components/RoamingChrist";
import { client } from "@/sanity/lib/client";
import { socialLinksQuery, scheduleQuery } from "@/sanity/lib/queries";
import Image from "next/image";

import { Analytics } from "@vercel/analytics/react";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

// Letras del título principal, como en el logo. Anton y Kaushan Script (licencia OFL)
// recortadas al alfabeto español para que carguen al instante.
const anton = localFont({
  src: "../fonts/anton-es.woff2",
  variable: "--font-anton",
  weight: "400",
});

const kaushan = localFont({
  src: "../fonts/kaushan-script-es.woff2",
  variable: "--font-kaushan",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ccr-landing.vercel.app"),
  title: {
    default: "Crecer con Cristo Redentor | Comunidad Juvenil",
    template: "%s | CCR",
  },
  description: "Comunidad juvenil católica de la Parroquia Nuestra Señora de la Asunción en Resistencia, Chaco. Sumate a vivir la fe, hacer amigos y ayudar a los demás a través del retiro Crecer, comunidades de perseverancia y Acción Social.",
  keywords: ["CCR", "Crecer con Cristo Redentor", "Juventud Católica", "Resistencia Chaco", "Retiro espiritual", "Comunidad juvenil", "Acción Social"],
  authors: [{ name: "Comunidad CCR" }],
  creator: "Comunidad CCR",
  publisher: "Comunidad CCR",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "CCR",
  },
  icons: {
    icon: [
      { url: '/favicon-light.png?v=2', media: '(prefers-color-scheme: light)' },
      { url: '/favicon-dark.png?v=2', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/og-small.png',
  },
  openGraph: {
    title: "Crecer con Cristo Redentor",
    description: "Movimiento juvenil. ¡Sumate a vivir en comunidad!",
    url: "https://ccr-landing.vercel.app",
    siteName: "Crecer con Cristo Redentor",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Crecer con Cristo Redentor",
    description: "Movimiento juvenil en Resistencia. ¡Sumate a vivir en comunidad!",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const scrollScript = `if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (!location.hash) window.scrollTo(0, 0);
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sanitySocialLinks, sanitySchedule] = await Promise.all([
    client.fetch(socialLinksQuery),
    client.fetch(scheduleQuery),
  ]);

  return (
    <html lang="es" className={`${dmSans.variable} ${outfit.variable} ${anton.variable} ${kaushan.variable}`} suppressHydrationWarning>
      <head>
        {/* Previene que Samsung Internet y otros navegadores fuercen su propio modo oscuro */}
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        {/* Antes de pintar: arrancar arriba al recargar (salvo enlaces a una #sección) y decidir si va la intro */}
        <script dangerouslySetInnerHTML={{ __html: `${scrollScript}${introScript}` }} />
      </head>
      <body className="antialiased min-h-screen bg-ccr-primary text-ccr-foreground flex flex-col font-sans">
        <BrandLoader />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {/* Fondo fijo global, tipo marca de agua. Con display:none y carga diferida,
              el navegador solo descarga el del tema activo. */}
          <div className="fixed inset-0 z-[-1] w-full h-[100dvh] pointer-events-none flex items-center justify-center dark:hidden">
            <div className="relative w-[300vw] max-w-none h-[300vw] sm:h-[1200px] opacity-15">
              <Image src="/bg-light.webp" alt="" fill sizes="100vw" className="object-contain object-center" />
            </div>
          </div>
          <div className="fixed inset-0 z-[-1] w-full h-[100dvh] pointer-events-none hidden dark:flex items-center justify-center">
            <div className="relative w-[300vw] max-w-none h-[300vw] sm:h-[1200px] opacity-10">
              <Image src="/bg-dark.jpg" alt="" fill sizes="100vw" className="object-contain object-center mix-blend-screen" />
            </div>
          </div>
          <ScheduleTicker scheduleItems={sanitySchedule} />
          <Navbar />
          <main className="flex-1 flex flex-col overflow-x-clip">{children}</main>
          <Footer settings={{ socialLinks: sanitySocialLinks }} />
          <RoamingChrist />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
