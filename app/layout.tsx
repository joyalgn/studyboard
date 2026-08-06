import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar"

export const metadata: Metadata = {
  title: "Studyboard",
  description: "A study group task coordination app",
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode; 
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar/>
        {children}
        </body>
    </html>
  );
}