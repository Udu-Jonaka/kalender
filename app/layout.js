// app/layout.js (or pages/_app.js for Pages Router)
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // Specify the weights you need
  variable: "--font-poppins",
});

import Navbar from "@/components/Navbar";
import { AOSInit } from "@/components/AOSInit";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body suppressHydrationWarning>
        <AOSInit />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
