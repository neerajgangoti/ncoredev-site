import { Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "NCoreDev | Code With Neeraj – Learn. Code. Build. Grow.",
  description:
    "Learn Web Development, Python, AI & Machine Learning with practical, real-world projects. Hindi + English.",
  icons: { icon: "/logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={sora.className}>{children}</body>
    </html>
  );
}
