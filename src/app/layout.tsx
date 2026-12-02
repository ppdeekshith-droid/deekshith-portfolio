import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DEEKSHITH CH — Full Stack Developer",
  description:
    "I build modern software, digital products and beautiful web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Oswald:wght@500;600;700&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-[#050507] text-[#f4f4f6] selection:bg-red-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
