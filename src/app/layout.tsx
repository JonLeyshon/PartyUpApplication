import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";
import { Auth0Provider } from "@auth0/nextjs-auth0";
import Footer from "../components/Footer";
import Header from "@/components/Header";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "PartyUp",
  description: "Social App to find mutual games with friends",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${kanit.variable} antialiased`}>
        <header className="min-h-[7vh] flex px-2 items-center">
          <Header />
        </header>
        <main className="h-[88vh] text-center">
          <Auth0Provider>{children}</Auth0Provider>
        </main>
        <footer className="min-h-[5vh] w-screen flex items-center justify-between px-6">
          <Footer />
        </footer>
      </body>
    </html>
  );
}
