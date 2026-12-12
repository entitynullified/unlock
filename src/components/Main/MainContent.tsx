import React from "react";
import styles from "./Main.module.scss";
import Selectbox, { SelectboxOption } from "../Selectbox/Selectbox";
import { MoonLoader } from "react-spinners";
import { StrategyTestResult } from "../../types";
import { useStrategyTest } from "./hooks/useStrategyTest";
import { IoSettings } from "react-icons/io5";

export interface MainContentProps {
  strategies: SelectboxOption[];
  strategyTestResult: StrategyTestResult;
  onSelectChange: (method: string) => void;
}

export const MainContent: React.FC<MainContentProps> = ({strategies, strategyTestResult, onSelectChange}) => {
  const [strategy, setStrategy] = React.useState<string>(window.sessionStorage.getItem("strategy") || "");
  const [selectboxStrategy, setSelectboxStrategy] = React.useState<string>(window.sessionStorage.getItem("selectboxStrategy") || "");
  const strategyTest = useStrategyTest(strategyTestResult);
  const isInit = strategyTestResult === "requesting" || strategyTestResult === "installing";
  const onConnectButtonClick = () => onSelectChange(selectboxStrategy as string);

  const resolveConnectButtonClassName = () => (isInit || selectboxStrategy === strategy) ? `${styles.button} ${styles.button__disabled}` : styles.button; 
  const resolveSettingsIconClassName = () => isInit ? `${styles.settings} ${styles.settings__rotate}` : styles.settings;

  React.useEffect(() => {
    if (strategyTestResult === "installing") {
      window.sessionStorage.setItem("strategy", selectboxStrategy);
      setStrategy(selectboxStrategy);
    }
  }, [strategyTestResult]);

  return (
    <div className={styles.mainContent}>
      <IoSettings size={150} className={resolveSettingsIconClassName()} />
      <div className={styles.status}></div>
      <div className={styles.title}>
        {strategyTest?.text}
      </div>
      <button className={`${resolveConnectButtonClassName()} ${styles.spinner}`} onClick={onConnectButtonClick}>
        {isInit && <MoonLoader size={15} color="#ffffff" />}
        <span>Установить</span>
      </button>
      <div className={styles.selectboxContainer}>
        <div className={styles.selectboxTitle}>Стратегия ANTI-DPI</div>
        <Selectbox text="Выберите из списка" options={strategies} disabled={isInit} onSelectChange={setSelectboxStrategy} />
      </div>
      <div className={styles.version}>Unlock YT/TG/Discord</div>
    </div>
  )
}
