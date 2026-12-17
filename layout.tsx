import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
export const metadata: Metadata = {
  title: "CHE Uganda | Creativity That Defines Your Brand",
  description: "Professional logo, poster, print and branding design services in Uganda."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<footer className="footer"><div className="container footer-inner"><strong>CHE UGANDA</strong><span>Creativity That Defines Your Brand.</span><span>+256 782 954 608 · ronaldchrispus0@gmail.com</span><small>© {new Date().getFullYear()} CHE Uganda. All rights reserved.</small></div></footer></body></html>;
}