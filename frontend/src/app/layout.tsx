import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ToastProvider } from "@/context/ToastProvider";

export const metadata: Metadata = {
  title: "Enrollment Portal",
  description: "Enrollment Portal Application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ToastProvider>
          <Navbar />

          <main className="main-content">{children}</main>
        </ToastProvider>
      </body>
    </html>
  );
}
