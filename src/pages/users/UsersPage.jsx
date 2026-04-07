import styles from "./UsersPage.module.css";
import Breadcrumbs from "../../components/breadcrumbs/Breadcrumbs";
import UsersContainer from "../../components/usersContainer/UsersContainer";
import UsersInfo from "../../components/usersInfo/UsersInfo";
// import { FaPlus } from "react-icons/fa";

const UsersPage = () => {
  return (
    <div className={styles.section}>
      <header className="users-header">
        <Breadcrumbs />

        <h1>User Management</h1>
        <p>
          Curate your organization's access hierarchy. Manage roles,
          permissions, and active status for all digital curators within the
          Fiscal Atelier ecosystem.
        </p>

        <button>
          {/* <FaPlus /> */}
          <span>Add User</span>
        </button>
      </header>
      <UsersContainer />
      <UsersInfo />
    </div>
  );
};

export default UsersPage;
