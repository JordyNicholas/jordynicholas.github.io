import "./globals.css";
import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { soraSans, sourceSans3 } from "@/theme/fonts";
import { ThemeRegistry } from "@/theme/ThemeRegistry";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Welcome! This is my portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      className={`${soraSans.variable} ${sourceSans3.variable}`}
    >
      <body>
        <AppRouterCacheProvider>
          <ThemeRegistry>
            {children}
          </ThemeRegistry>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
