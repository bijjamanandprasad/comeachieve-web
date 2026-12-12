"use client";

import { ThemeProvider } from "next-themes";
import { SmoothScroll } from "./SmoothScroll";
import { ContactProvider } from "./ContactContext";
import { ContactDrawer } from "./ContactDrawer";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <ContactProvider>
        <SmoothScroll>{children}</SmoothScroll>
        <ContactDrawer />
      </ContactProvider>
    </ThemeProvider>
  );
}
