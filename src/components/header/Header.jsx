import styles from "./Header.module.css";
import { FaSearch } from "react-icons/fa";
import userImg from "../../assets/user.png";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.search}>
        <FaSearch className={styles.icon} />
        <input type="search" placeholder="Search data points..." />
      </div>
      <div className={styles.info}>
        <div>
          <p>Alexander Thorne</p>
          <span>Chief Architect</span>
        </div>
        <div className={styles.img}>
          <img src={userImg} alt="user" />
        </div>
      </div>
    </header>
  );
};

export default Header;
