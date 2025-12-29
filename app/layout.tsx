import type { Metadata } from "next";
import "./globals.css";
import "aos/dist/aos.css";
import { LayoutContent } from "./LayoutContent";

export const metadata: Metadata = {
  title: "Clutched Studio",
  description: "Where every play feels like a clutch moment, and every gamer finds their victory.",
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css?family=Manrope:400|Plus+Jakarta+Sans:400" rel="stylesheet" />
      </head>
      <body className="m-0 p-0 w-full min-h-screen overflow-x-hidden">
        <LayoutContent>{children}</LayoutContent>
      </body>
    </html>
  );
}
