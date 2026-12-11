import React from "react";
import styles from "./About.module.scss";
import { Info } from "../Info/Info";

export const About: React.FC = () => {
  const aboutInfoItems = [{title: "Версия", value: "1.0.0"}];
  const githubInfoItems = [
    {title: "Разработчик", value: "IVAN SHULTZ"},
    {title: "Telegram", value: "@entitynullified"},
    {title: "Репозиторий", value: "github.com/entitynullified/unlock"},
  ];
  return (
    <div className={styles.content}>
      <div className={styles.title}>О программе</div>
      <Info description={""} items={aboutInfoItems} />
      <Info description={""} items={githubInfoItems} />
    </div>
  )
}