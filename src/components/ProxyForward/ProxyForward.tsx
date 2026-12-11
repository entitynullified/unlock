import React from "react";
import styles from "./ProxyForward.module.scss";
import { Info } from "../Info/Info";

export interface ProxyForwardProps {
  ip: string;
  port: number;
}

export const ProxyForward: React.FC<ProxyForwardProps> = ({ip, port}) => {
  const infoItems = [
    {title: "Протокол", value: "TCP"},
    {title: "Тип прокси", value: "Прямой"},
    {title: "IP", value: ip},
    {title: "Порт", value: port},
  ];
  return (
    <div className={styles.content}>
      <div className={styles.title}>Proxy Forward</div>
      <Info description={"Информация о прокси-сервере"} items={infoItems} />
    </div>
  )
}