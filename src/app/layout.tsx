import type { Metadata } from "next";
import { SAWAD_DATA } from "@/data/sawad";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SAWAD_DATA.site.url),
  title: {
    default: SAWAD_DATA.site.title,
    template: `%s | ${SAWAD_DATA.profile.name}`,
  },
  description: SAWAD_DATA.site.description,
  icons: {
    icon: SAWAD_DATA.site.favicon,
  },
  openGraph: {
    title: SAWAD_DATA.site.title,
    description: SAWAD_DATA.site.description,
    url: SAWAD_DATA.site.url,
    siteName: SAWAD_DATA.profile.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SAWAD_DATA.site.title,
    description: SAWAD_DATA.site.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#151312] text-white antialiased"
      >
        {children}
      </body>
    </html>
  );
}
