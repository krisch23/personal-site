import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata = {
  title: "Krishna Chigurupati — AI Engineer & Freelancer",
  description:
    "Building AI-powered solutions and intelligent automation tools. Freelance AI engineer specializing in ML integration, AI agents, and full-stack development.",
  keywords: [
    "AI Engineer",
    "Freelancer",
    "Machine Learning",
    "AI Agents",
    "FastAPI",
    "Python",
    "Full-Stack Developer",
  ],
  authors: [{ name: "Krishna Chigurupati" }],
  openGraph: {
    title: "Krishna Chigurupati — AI Engineer & Freelancer",
    description:
      "Building AI-powered solutions and intelligent automation tools.",
    url: "https://krishnachigurupati.com",
    siteName: "Krishna Chigurupati",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishna Chigurupati — AI Engineer & Freelancer",
    description:
      "Building AI-powered solutions and intelligent automation tools.",
    creator: "@krishnachigurupati",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
