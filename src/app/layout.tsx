import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Mr Shanshah — Director & Creative Lead",
  description: "Director & Creative Lead. Founder of ZHESHEE studio. Portfolio and selected works.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} antialiased`}>
      <body className="bg-white text-black selection:bg-[#00FF38] selection:text-black min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}

