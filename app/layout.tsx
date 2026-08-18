import "@/app/globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { fontMono, manrope, oxaniumHeading } from "@/components/ui/fonts";
import { cn } from "@/lib/utils";
import { AuthStoreProvider } from "./(auth)/lib/providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        manrope.variable,

        oxaniumHeading.variable
      )}
    >
      <body>
        <ThemeProvider>
          <AuthStoreProvider>{children} </AuthStoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
