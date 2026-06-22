import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Nana Bites - Menua Bersamamu | Cookies & Brownies Premium",
  description: "Cita rasa autentik cookies dan brownies premium yang dipanggang segar dengan mentega murni pilihan, siap menemani setiap langkah perjalanan rasa Anda.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
