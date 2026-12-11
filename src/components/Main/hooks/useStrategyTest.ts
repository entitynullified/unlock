
import { StrategyTestResult } from "../../../types";

export const useStrategyTest = (strategyTestResult: StrategyTestResult) => {
  if (strategyTestResult === "requesting") return {text: "Запрашиваем административные права"};
  if (strategyTestResult === "installing") return {text: "Устанавливаем стратегию"};
  if (strategyTestResult && typeof strategyTestResult === "object") {
    const {discord, youtube} = strategyTestResult;
    if (!discord && !youtube) return {text: "Cтратегия установлена. YouTube/Discord разблокированы"};
    if (!discord && youtube) return {text: "⚠️Cтратегия работает частично. Рекомендуем поменять"};
    if (!youtube && discord) return {text: "⚠️Cтратегия работает частично. Рекомендуем поменять"};
    if (youtube && discord) return {text: "⚠️Cтратегия не работает для вашего провайдера"};
  }
}