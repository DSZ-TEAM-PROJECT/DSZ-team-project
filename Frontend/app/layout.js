import { Fraunces, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--f-display", axes: ["opsz"] });
const body = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-body" });

export const metadata = {
  title: "UniPrep AI: study, practise, get placed",
  description: "College-wise notes, an AI study assistant, adaptive tests and placement preparation in one place.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body><div id="curtain" className="curtain" aria-hidden="true" />{children}</body>
    </html>
  );
}
