import type { Metadata } from "next";
import localFont from "next/font/local";
import { Archivo } from "next/font/google";
import "./globals.css";
import { seasons } from "../../content/seasons";

const jetbrainsMono = localFont({
  src: "../../public/fonts/JetBrainsMono-var.woff2",
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: true,
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "oddbatch · a quiet shelf for small apps",
  description:
    "Independent tools built by people without marketing teams. Collected here because the good ones are hard to find.",
  metadataBase: new URL("https://oddbatch.app"),
  alternates: {
    canonical: "https://oddbatch.app",
  },
  openGraph: {
    title: "oddbatch",
    description: "A quiet shelf for small apps.",
    url: "https://oddbatch.app",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "oddbatch",
    description: "A quiet shelf for small apps.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${archivo.variable}`}>
      <head>
        {/* Restore persisted theme before first paint to avoid flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;try{var t=localStorage.getItem('oddbatch-theme');if(t==='dark')d.setAttribute('data-theme','dark');}catch(e){}try{var q=new URLSearchParams(location.search);var p=q.get('season');var s=${JSON.stringify(seasons)};var t0=new Date(),z=function(v){return(v<10?'0':'')+v;},n=t0.getFullYear()+'-'+z(t0.getMonth()+1)+'-'+z(t0.getDate());var on=p!==null?p:(s.filter(function(x){return x.start<=n&&n<=x.end;})[0]||{}).slug;if(on)d.setAttribute('data-season',on);if(q.get('theme')==='dark')d.setAttribute('data-theme','dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
