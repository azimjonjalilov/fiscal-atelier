import { Link, NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";
import logo from "../../assets/logo.png";
import { DashboardIcon, TransactionsIcon, UsersIcon } from "../../utils/icons";

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <Link to="/" className={styles.logo}>
        <div className={styles.img}>
          <img src={logo} alt="logo" />
          <span>Fiscal Atelier</span>
        </div>
        <p>Wealth Management</p>
      </Link>

      <nav className={styles.navbar}>
        <ul>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? styles.active : "")}
            >
              <DashboardIcon />
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="transactions"
              className={({ isActive }) => (isActive ? styles.active : "")}
            >
              <TransactionsIcon />
              <span>Transactions</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="users"
              className={({ isActive }) => (isActive ? styles.active : "")}
            >
              <UsersIcon />
              <span>User List</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
