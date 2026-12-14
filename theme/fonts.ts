import { Sora, Source_Sans_3 } from "next/font/google";

/**
 * next/font loaders — import only from Server Components (e.g. app/layout.tsx).
 *
 * Next.js requires `variable` to be a string literal at the call site (not a
 * shared constant). Keep these names identical to `theme/fontTokens.ts`.
 */
export const soraSans = Sora({
  variable: "--font-sora-sans",
  subsets: ["latin"],
});

export const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin"],
});
