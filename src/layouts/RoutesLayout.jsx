import { Outlet } from "react-router-dom";
import styles from "./RoutesLayout.module.css";
import Sidebar from "../components/sidebar/Sidebar";
import Header from "../components/header/Header";

const RoutesLayout = () => {
  return (
    <div className={styles.wrapper}>
      <aside className={styles.sidebar}>
        <Sidebar />
      </aside>
      <header className={styles.header}>
        <Header />
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
};

export default RoutesLayout;
