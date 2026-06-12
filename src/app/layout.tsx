import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: "JanMitra — Citizen Services & Government Schemes Portal",
  description:
    "JanMitra helps Indian citizens discover government schemes, check eligibility, and access trusted public information. Available in English, Hindi, and Telugu.",
  keywords: [
    "government schemes",
    "India",
    "citizen services",
    "PM-KISAN",
    "Ayushman Bharat",
    "Jan Mitra",
    "public welfare",
  ],
  authors: [{ name: "JanMitra Team" }],
  openGraph: {
    title: "JanMitra — Citizen Services & Government Schemes Portal",
    description:
      "Discover government schemes, check eligibility, and access trusted citizen services.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased font-sans" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('janmitra-theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
