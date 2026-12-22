import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { person } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import "./globals.css";
import "./phone.css";
import "./sections.css";
import "./mac.css";

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona", display: "swap" });

const title = `${person.name}, ${person.role}`;
const description =
  "Flutter developer in Damascus, open to remote. 4+ years, 10+ live apps on Google Play and the App Store, one with 100K+ downloads. Search my projects by skill or download my CV.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: person.fullName, url: person.linkedin }],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: person.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#ffb45c", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mona.variable}>
      <body>{children}</body>
    </html>
  );
}
