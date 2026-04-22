import Image from "next/image";
import styles from "./page.module.css";
import HomePage from "./HomePage";

export default function Home() {


  return (
    <div className={styles.page}>

      <HomePage></HomePage>

    </div>
  );
}


