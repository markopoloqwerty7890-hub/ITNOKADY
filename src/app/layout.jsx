import { Roboto } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WebBackground from "@/components/WebBackground";
import LenisProvider from "@/components/LenisProvider";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700", "800", "900"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata = {
  title: "IT Nokady",
  description: "IT-академия нового поколения",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={`${roboto.variable} font-['Roboto'] antialiased`}>
        <LenisProvider>
          <WebBackground />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </LenisProvider>
      </body>
    </html>
  );
}
