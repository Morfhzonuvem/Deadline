import type { Metadata, Viewport } from "next";
import "@fontsource/archivo-black/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "../styles/tokens.css";
import "../styles/motion.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deadline",
  description: "Aulas, entregas e anotações da turma num lugar só.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "Deadline", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = { themeColor: "#101010", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  );
}
