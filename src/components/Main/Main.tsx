import React from "react";
import styles from "./Main.module.scss";
import { SelectboxOption } from "../Selectbox/Selectbox";
import { useConfig } from "./hooks/useConfig";
import { StrategyTestResult, TelegramProxyConfigType } from "../../types";
import { MainContent } from "./MainContent";
import { ProxyForward } from "../ProxyForward/ProxyForward";
import { ProxyMTProto } from "../ProxyMTProto/ProxyMTProto";
import { About } from "../About/About";
import { LuPanelLeftClose, LuPanelLeftOpen } from "react-icons/lu";
import { CiLaptop } from "react-icons/ci";
import { FcAbout, FcSettings } from "react-icons/fc";

export interface MainProps {
  ip: string;
  strategies: SelectboxOption[];
  strategyTestResult: StrategyTestResult;
  telergamProxyConfig: TelegramProxyConfigType | null;
  onSelectChange: (method: string) => void;
}

enum MENU {ANTIDPI, PFORWARD, PMTPROTO, ABOUT}

export const Main: React.FC<MainProps> = ({onSelectChange, ip, strategies, strategyTestResult, telergamProxyConfig: proxyTgConfig}) => {
  
  const [menuOpened, setMenuOpened] = React.useState<boolean>(true);
  const [menuValue, setMenuValue] = React.useState<MENU>(MENU.ANTIDPI);
  const config = useConfig(proxyTgConfig);
  
  const menuItems = [
    ["ANTI-DPI", <FcSettings size={20} />, MENU.ANTIDPI],
    ["Proxy Forward", <CiLaptop size={20} />, MENU.PFORWARD],
    ["MTProxy", <CiLaptop size={20} />, MENU.PMTPROTO],
    ["О программе", <FcAbout size={20} />, MENU.ABOUT]
  ] as const;

  const onMenuItemClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const datasetMenuValue = Number(event.currentTarget.dataset.menu);
    setMenuValue(datasetMenuValue);
  }

  const resolveMenuClassName = () => menuOpened ? styles.menu : `${styles.menu} ${styles.menu__opened}`;
  const resolveContentClassName = () => menuOpened ? styles.content : `${styles.content} ${styles.content__full}`;
  const resolveMenuIconClassName = () => menuOpened ? "" : styles.menuIconHide;
  const resolveMenuMinimizeClassName = () => menuOpened ? "" : styles.menuMinimizeOpen;
  const resolveMenuItemClassName = (menuItem: MENU) => menuItem === menuValue ? `${styles.menuItem} ${styles.menuItem__current}` : styles.menuItem;

  const onMenuMinimize = () => {
    setMenuOpened(!menuOpened);
  }

  let content = undefined;
  const menuMinimizeIcon = menuOpened ? 
    <LuPanelLeftClose className={resolveMenuMinimizeClassName()} size={20} onClick={onMenuMinimize} /> :
    <LuPanelLeftOpen className={resolveMenuMinimizeClassName()} size={20} onClick={onMenuMinimize} />

  if (menuValue === MENU.ANTIDPI) content = <MainContent strategyTestResult={strategyTestResult} strategies={strategies} onSelectChange={onSelectChange} />;
  if (menuValue === MENU.PFORWARD) content = <ProxyForward ip={ip} port={config.youtube.port} />;
  if (menuValue === MENU.PMTPROTO) content = <ProxyMTProto ip={ip} port={Number(config.tg.port)} secret={String(config.tg.secret)} />;
  if (menuValue === MENU.ABOUT) content = <About />;

  return (
    <>
      <div className={resolveMenuClassName()}>
        <div className={styles.icons}>
          <img className={resolveMenuIconClassName()} width={20} src="app-icon.png" />
           {menuMinimizeIcon}
        </div>
        <div className={styles.menuItems}>
          {menuItems.map(item => (<div data-menu={item[2]} className={resolveMenuItemClassName(item[2])} onClick={onMenuItemClick}>{item[1]}<div>{item[0]}</div></div>))}
        </div>
      </div>
      <div className={resolveContentClassName()}>{content}</div>
    </>
  )
}