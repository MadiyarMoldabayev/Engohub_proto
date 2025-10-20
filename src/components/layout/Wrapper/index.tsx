"use client";

import { usePathname } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import Header from "../../Header";
import Footer from "../../Footer";
import Sidebar from "../Sidebar";
import styles from "./Wrapper.module.scss";

export default function Wrapper({ children }: { children: React.ReactNode }) {
  const pathname: string = usePathname();
  const isAuth: boolean = useAppSelector(state => state.admin.isAuth);

  if (pathname.includes("/admin/auth")) {
    return <main className={styles.auth}>{children}</main>;
  }

  if (isAuth && pathname.includes("/admin")) {
    return (
      <main className={styles.dashboard}>
        <Sidebar />
        <div className={styles.dashboard__content}>{children}</div>
      </main>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
