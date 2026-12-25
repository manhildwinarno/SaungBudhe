import type { Metadata } from "next";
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
  title: "Mie Gachoor Saung Budhe",
  description:
    "Sensasi Mie Hotplate yang Panasnya Pantang Padam! Nikmati gurihnya kuah tipis rahasia Mie Gachoor Mak'e. Cobain menu lainnya seperti Mie Mercon, Mie Kuah Nyemek, dan lainnya!",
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
