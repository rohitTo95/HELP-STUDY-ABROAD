import type { Metadata } from "next";
import "./globals.css";
import ThemeRegistry from "./src/components/ThemeRegistry/ThemeRegistry";
import { SessionProvider } from "./src/components/auth/SessionProvider";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="default-inner-spacing-left default-inner-spacing-right">
        <SessionProvider>
          <ThemeRegistry>
            {children}
          </ThemeRegistry>
        </SessionProvider>
      </body>
    </html>
  );
}
