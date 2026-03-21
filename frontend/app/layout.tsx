import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./themes/bloomberg.css";
import "./themes/editorial.css";
import "./themes/calm.css";
import { MainLayout } from "@/components/Layout/MainLayout";
import { ThemeProvider } from "@/components/Theme/ThemeProvider";
import { DesignThemeProvider } from "@/components/Theme/DesignThemeProvider";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Stock Insight — AI 주식 딥리서치 분석",
  description: "종목코드 하나로 전문가급 투자 분석 리포트를 받아보세요. 실시간 데이터 기반 AI 딥리서치.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ThemeProvider defaultTheme="dark">
          <DesignThemeProvider>
            <MainLayout>
              {children}
            </MainLayout>
          </DesignThemeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
