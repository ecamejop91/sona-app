import localFont from "next/font/local";
import "../styles/globals.css";

const archivo = localFont({
  src: [
    { path: "./fonts/Archivo-VariableFont.ttf", style: "normal" },
    { path: "./fonts/Archivo-Italic-VariableFont.ttf", style: "italic" },
  ],
  variable: "--font-archivo",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata = {
  title: "Sona",
  description: "AI Interview Practice with a Live Avatar Interviewer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} ${instrumentSerif.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
