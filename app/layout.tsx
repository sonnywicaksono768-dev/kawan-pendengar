import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted so the build never fetches Google Fonts at build time (Vercel's
// build egress to fonts.googleapis.com fails and crashes next/font/google).
const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  display: "swap",
  weight: "400 700",
  variable: "--font-jakarta",
});

const fraunces = localFont({
  src: "./fonts/fraunces-latin.woff2",
  display: "swap",
  weight: "400 600",
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: {
    default: "Rumah Teduh, ruang aman untuk didengar dan dilindungi",
    template: "%s | Rumah Teduh",
  },
  description:
    "Ruang aman digital untuk bertanya, bercerita, dan mencari pertolongan. Terbuka untuk semua kalangan. Bukan pengganti psikolog atau layanan darurat.",
  applicationName: "Rumah Teduh",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#101815" },
  ],
};

const THEME_BOOT = `try{var t=sessionStorage.getItem("kawan-pendengar.theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body>
        <a className="skip-link" href="#konten">
          Lompat ke konten
        </a>
        {children}
      </body>
    </html>
  );
}
