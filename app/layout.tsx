import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lucas.piressimao.com.br"),
  title: "Lucas Pires Simão | Senior DevOps Engineer & Cloud Architect",
  description:
    "Senior DevOps Engineer and Cloud Architect working across AWS, Microsoft Azure, EKS, AKS, Terraform and CI/CD for reliable cloud platforms.",
  keywords: [
    "Lucas Pires Simão",
    "DevOps Engineer",
    "Cloud Architect",
    "Infrastructure Specialist",
    "AWS",
    "Microsoft Azure",
    "Azure Kubernetes Service",
    "Kubernetes",
    "Terraform",
    "Platform Engineering",
    "Cloud Security",
    "Observability",
  ],
  openGraph: {
    title: "Lucas Pires Simão | Senior DevOps Engineer & Cloud Architect",
    description:
      "Infrastructure, automation, security, observability, and platform engineering for high-scale and business-critical systems.",
    url: "https://lucas.piressimao.com.br",
    siteName: "Lucas Pires Simão",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Lucas Pires Simão",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lucas Pires Simão | Senior DevOps Engineer & Cloud Architect",
    description:
      "Building scalable cloud platforms with reliability, automation, security, and operational depth.",
    images: ["/images/profile.jpg"],
  },
  alternates: {
    canonical: "https://lucas.piressimao.com.br",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
