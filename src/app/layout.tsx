import type { Metadata } from "next";
import { Wrapper } from "@/lib/components";
import StoreProvider from "@/lib/redux/StoreProvider";
import "react-loading-skeleton/dist/skeleton.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "NGO Consult Hub - Поддержка НПО Казахстана и Центральной Азии",
  description:
    "Мы помогаем НПО быть прозрачными, устойчивыми и эффективными: финансы, право, управление, цифровизация.",
  keywords: [
    "НПО",
    "некоммерческие организации",
    "финансы НПО",
    "консалтинг",
    "гранты",
    "отчётность",
    "Казахстан",
    "Центральная Азия",
  ],
  authors: [{ name: "NGO Consult Hub" }],
  openGraph: {
    title: "NGO Consult Hub - Поддержка НПО",
    description: "Финансы, право, управление и цифровизация для НПО Казахстана и Центральной Азии",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <StoreProvider>
        <Wrapper>{children}</Wrapper>
      </StoreProvider>
    </html>
  );
}
