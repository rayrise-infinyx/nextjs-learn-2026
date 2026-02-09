import type { Metadata } from "next";
import { Roboto} from "next/font/google";
import "@/app/globals.css";

const geistSans = Roboto({
  variable: "--font-roboto-sans",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: "My First Project",
  description: "Playing with code here and there.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable}  antialiased bg-white`}
      >
        {/* <p className="bg-yellow-500 text-red-400"> Good Person</p> */}
        {children}
      </body>
    </html>
  );
}
