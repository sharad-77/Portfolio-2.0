import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/hooks/theme-context";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Geist_Mono, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Chavda Sharad — Backend Engineer",
    template: "%s — Chavda Sharad",
  },
  description:
    "Software Engineer Trainee at BitNet Infotech. I build high-performance backend systems, microservices architectures, and distributed platforms.",
  keywords: [
    "Chavda Sharad",
    "backend engineer",
    "microservices",
    "distributed systems",
    "Go",
    "Kafka",
    "Kubernetes",
    "BitNet Infotech",
  ],
  authors: [{ name: "Chavda Sharad", url: "https://github.com/sharad-77" }],
  creator: "Chavda Sharad",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Chavda Sharad — Backend Engineer",
    description:
      "Software Engineer Trainee at BitNet Infotech. Building high-performance backend systems and distributed platforms.",
    siteName: "Chavda Sharad",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chavda Sharad — Backend Engineer",
    description:
      "Software Engineer Trainee at BitNet Infotech. Building high-performance backend systems and distributed platforms.",
    creator: "@sharadchavda",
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
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={cn(
        "h-full",
        "scroll-smooth",
        "antialiased",
        "font-sans",
        hankenGrotesk.variable,
        geistMono.variable
      )}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (_) {}
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="flex min-h-full flex-col items-center">
        <ThemeProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
