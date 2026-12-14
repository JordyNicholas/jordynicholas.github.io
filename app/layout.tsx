import type { ReactNode } from "react";

/**
 * Root layout required by Next.js. Locale-specific `<html lang>` lives in
 * `app/[locale]/layout.tsx`.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
