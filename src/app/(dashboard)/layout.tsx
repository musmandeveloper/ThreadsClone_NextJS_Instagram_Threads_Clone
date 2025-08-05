import type { Metadata } from "next";
import "@/app/globals.css";
import { inter, lusitana } from "../../../public/assets/fonts/fonts";


export const metadata: Metadata = {
  title: "Threads Clone",
  description: "Full-stack Next.js App",
};

export default function DashboardLayout({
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
