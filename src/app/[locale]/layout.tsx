import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/navbar";
import SmoothScroll from "@/components/provider/smoothScroll";
import Footer from "@/components/layout/footer";
import ThemeProvider from "@/components/provider/themeProvider";
import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import { routing } from "@/i18n/routing";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Saung Budhe",
  description:
    "Nikmati sensasi mie hotplate yang panasnya pantang padam dengan kuah gurih racikan khas Saung Budhe. Coba juga Mie Mercon, Mie Kuah Nyemek, dan menu lainnya!",
};

export const viewport: Viewport = {
  themeColor: "#450a0a",
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return (
    <html
      lang={locale}
      className={cn("h-full", "antialiased", montserrat.variable, "font-sans")}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>
          <Analytics />
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            <SmoothScroll>
              <Navbar />
              {children}
              <Footer />
            </SmoothScroll>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
