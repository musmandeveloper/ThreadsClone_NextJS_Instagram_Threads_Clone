import type { Metadata } from "next";
import "./globals.css";
import { inter, lusitana } from "../../public/assets/fonts/fonts";


export const metadata: Metadata = {
  title: "Threads Clone Title",
  description: "Full-stack Next.js App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`} >
        {children}
      </body>
    </html>
  );
}
