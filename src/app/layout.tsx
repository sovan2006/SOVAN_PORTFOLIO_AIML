import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#f8fafc",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sovan-barik-portfolio.netlify.app"),
  title: "Sovan Barik | AI/ML Engineer & Full-Stack Developer",
  description:
    "Official portfolio of Sovan Barik — AI/ML Engineer and Full-Stack Developer specializing in Generative AI, RAG architectures, Computer Vision, and modern web platforms.",
  keywords: [
    "Sovan Barik",
    "AI/ML Engineer",
    "Full-Stack Developer",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "YOLO",
    "RAG",
    "Next.js",
    "FastAPI",
    "PyTorch",
    "Portfolio"
  ],
  authors: [{ name: "Sovan Barik", url: "https://github.com/sovan2006" }],
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "Sovan Barik — AI/ML Engineer & Full-Stack Developer",
    description:
      "Building intelligent digital experiences using AI, machine learning, and full-stack technologies.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/assets/sovan-silver-tech-hero.png",
        width: 1536,
        height: 1024,
        alt: "Sovan Barik — Silver Tech Developer Mascot and AI Companion"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Sovan Barik | AI/ML Engineer & Full-Stack Developer",
    description: "Building intelligent digital experiences using AI, machine learning, and full-stack technologies.",
    images: ["/assets/sovan-silver-tech-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
