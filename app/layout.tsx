import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-headline",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ferritelabs.com"),
  title: {
    default: "Ferrite Labs — Business-Native Software",
    template: "%s · Ferrite Labs",
  },
  description:
    "Ferrite Labs builds business-native software for companies whose workflows have outgrown SaaS. Custom-fit software. Owned data. Managed operation.",
  applicationName: "Ferrite Labs",
  keywords: [
    "business-native software",
    "custom software",
    "SaaS replacement",
    "managed software",
    "Ferrite Labs",
    "Ferrite Frame",
    "Ferrite Core",
    "Ferrite Fabric",
    "Ferrite Forge",
  ],
  openGraph: {
    title: "Ferrite Labs — Business-Native Software",
    description:
      "Stop renting someone else's operating model. Custom-fit software. Owned data. Managed operation.",
    type: "website",
    locale: "en_US",
    siteName: "Ferrite Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ferrite Labs — Business-Native Software",
    description:
      "SaaS was built for distribution. Ferrite is built for fit.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f4ee",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="grain antialiased">{children}</body>
    </html>
  );
}
