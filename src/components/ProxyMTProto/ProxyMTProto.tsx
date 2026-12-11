import React from "react";
import styles from "./ProxyMTProto.module.scss";
import { Info } from "../Info/Info";
import { QRCodeSVG } from "qrcode.react";

export interface ProxyMTProtoProps {
  ip: string;
  port: number;
  secret: string;
}

export const ProxyMTProto: React.FC<ProxyMTProtoProps> = ({ip, port, secret}) => {
  const infoItems = [
    {title: "Тип прокси", value: "MTProxy"},
    {title: "IP", value: ip},
    {title: "Порт", value: port},
    {title: "Ключ", value: secret}
  ];
  return (
    <div className={styles.content}>
      <div className={styles.title}>MTProxy</div>
      <Info description={"Информация о прокси-сервере"} items={infoItems} />
      <div className={styles.wrapperQR}>
        <div className={styles.titleQR}>QR-код для автоматической настройки:</div>
        <QRCodeSVG className={styles.qr} style={{borderRadius: 8, border: "5px solid #ffffff"}} size={130} value={`tg://proxy?server=${ip}&port=${port}&secret=dd${secret}`} />
      </div>
    </div>
  )
}