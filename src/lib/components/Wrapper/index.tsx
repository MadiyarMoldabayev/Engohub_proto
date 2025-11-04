"use client";

import cn from "classnames";
import { Inter } from "next/font/google";
import { useAppSelector } from "@/lib/redux/hooks";
import { RootState } from "@/lib/redux/store";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import Assistent from "../Assistent";
import styles from "./Wrapper.module.scss";

const inter = Inter({ subsets: ["latin"] });

export default function Wrapper({ children }: { children: React.ReactNode }) {
  const accessibility = useAppSelector((state: RootState) => state.accessibility);

  const isEnabled = accessibility.enabled;

  return (
    <body
      className={cn(inter.className, styles.body, {
        dark: isEnabled && accessibility.theme === "dark",
        [styles.accessibility]: isEnabled,
        [styles.themeBW]: isEnabled && accessibility.theme === "bw",
        [styles.fontSm]: isEnabled && accessibility.fontSize === "sm",
        [styles.fontMd]: isEnabled && accessibility.fontSize === "md",
        [styles.fontLg]: isEnabled && accessibility.fontSize === "lg",
        [styles.hideImages]: isEnabled && !accessibility.showImages,
      })}
    >
      <Header />
      <main className="min-h-screen">{children}</main>
      <Assistent />
      <Footer />
    </body>
  );
}
