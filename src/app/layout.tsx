import type { Metadata, Viewport } from "next";
import { Archivo, Archivo_Black, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  weight: "400",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const handwriting = localFont({
  variable: "--font-handwriting",
  src: "./fonts/myhandwriting.otf",
});

export const metadata: Metadata = {
  title: "Caitlin — Portfolio",
  description:
    "Systems Design Engineering @ UWaterloo. Projects, toolkit and more.",
};

export const viewport: Viewport = {
  themeColor: "#dcdfda",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${archivoBlack.variable} ${jetbrainsMono.variable} ${handwriting.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-forest px-4 py-2 text-mist focus:not-sr-only focus:fixed focus:top-3 focus:left-1/2 focus:-translate-x-1/2"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
