import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fruityvice",
  description: "A powerful webservice which provides data for all kinds of fruit!",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@300;400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="flex min-h-full flex-col font-['Source_Sans_Pro']">{children}</body>
    </html>
  );
}
