import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PawSphere | Pet Healthcare, Marketplace & Community Platform",
  description:
    "PawSphere is an all-in-one pet care platform combining verified vet support, digital health records, trusted marketplace, emergency help, and community for pet owners.",
  keywords:
    "pet care Bangladesh, vet consultation app, pet health passport, pet marketplace, pet community, PawSphere, pet healthtech",
  openGraph: {
    title: "PawSphere | Pet Healthcare, Marketplace & Community Platform",
    description:
      "PawSphere is an all-in-one pet care platform combining verified vet support, digital health records, trusted marketplace, emergency help, and community for pet owners.",
    type: "website",
    locale: "en_US",
    siteName: "PawSphere",
  },
  twitter: {
    card: "summary_large_image",
    title: "PawSphere | Pet Healthcare, Marketplace & Community Platform",
    description:
      "PawSphere is an all-in-one pet care platform combining verified vet support, digital health records, trusted marketplace, emergency help, and community for pet owners.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col antialiased"
        style={{ fontFamily: "var(--font-inter), var(--font-body)" }}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
