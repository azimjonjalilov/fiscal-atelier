import Info from "./Info";
import styles from "./UsersInfo.module.css";

const UsersInfo = () => {
  return (
    <div className={styles.container}>
      <Info />
      <Info />
      <Info />
    </div>
  );
};

export default UsersInfo;
