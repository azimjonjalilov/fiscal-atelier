import styles from "./UsersInfo.module.css";
import { EditorIcon } from "../../assets/icons/Icons";

const Info = () => {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>
        <EditorIcon />
      </div>
      <h3>Title</h3>
      <p className={styles.desc}>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore hic
        id aliquid impedit. Rerum mollitia assumenda laboriosam error recusandae
        id nihil alias veritatis animi reiciendis, et voluptates commodi
        temporibus? Iste.
      </p>
      <p className={styles.active}>3 active curators</p>
    </div>
  );
};

export default Info;
