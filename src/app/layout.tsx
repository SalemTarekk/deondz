import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ديونDZ - إدارة الديون",
  description: "منصة متكاملة لإدارة الديون والحسابات للمحلات التجارية",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
