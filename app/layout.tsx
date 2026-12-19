import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Viana AI — Asisten Obrolan Cerdas",
  description:
    "Ngobrol dengan Viana, asisten AI yang ramah untuk menjawab pertanyaan, menulis, dan bertukar ide.",
};

export const viewport: Viewport = {
  themeColor: "#F5F4EF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${bricolage.variable} h-full bg-background antialiased`}
    >
      <body className="flex h-full flex-col font-sans">{children}</body>
    </html>
  );
}
