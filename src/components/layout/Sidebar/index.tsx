import { ArrowLeftStartOnRectangleIcon } from "@heroicons/react/24/solid";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks";
import { logout } from "@/redux/slices/adminSlice";
import styles from "./Sidebar.module.scss";

export default function Sidebar() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  function handleLogout() {
    router.push("/");
    dispatch(logout(null));
  }

  return (
    <div className={styles.sidebar}>
      <div className={styles.part}></div>
      <div className={styles.part}>
        <button className={styles.link} onClick={handleLogout}>
          <ArrowLeftStartOnRectangleIcon width={24} height={24} color="#fff" />
          <span>Выйти</span>
        </button>
      </div>
    </div>
  );
}
