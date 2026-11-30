import type { Metadata } from "next";
import { Poppins, Nunito } from "next/font/google";
import "@/styles/globals.css";
import { getAllPosts } from "@/lib/posts";
import { AppShell } from "@/components/layout/AppShell";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Senyum Sehat Nusantara — Blog Kesehatan Gigi & Mulut",
    template: "%s | Senyum Sehat Nusantara",
  },
  description:
    "Catatan seorang tenaga kesehatan gigi tentang pelayanan poli gigi, edukasi kesehatan mulut, serta pencegahan stunting dan kesehatan ibu anak.",
  icons: {
    icon: "/images/identitas/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const posts = getAllPosts().map(({ content: _content, ...meta }) => meta);

  return (
    <html lang="id" className={`${poppins.variable} ${nunito.variable}`}>
      <body className="min-h-screen antialiased">
        <AppShell posts={posts}>{children}</AppShell>
      </body>
    </html>
  );
}
