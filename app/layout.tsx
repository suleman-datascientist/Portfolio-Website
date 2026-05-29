import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khadija Kashif | Digital Marketing Expert",
  description:
    "Accelerating brand growth through data-driven marketing. Performance marketing, SEO, content strategy and brand storytelling by Khadija Kashif.",
  keywords: [
    "Digital Marketing",
    "Performance Marketing",
    "SEO",
    "Brand Strategy",
    "Khadija Kashif",
    "Portfolio"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
