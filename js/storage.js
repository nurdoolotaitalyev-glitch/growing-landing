import { setText } from "./dom.js";

// Читает JSON из LocalStorage; при отсутствии ключа или повреждённых данных вернёт fallback
export function readJSON(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch (error) {
        console.warn("Повреждённые данные в ключе " + key + ":", error.message);
        return fallback;
    }
}

// Лаб. 14, задание 6: счётчик загрузок страницы в текущей вкладке (SessionStorage)
export function initVisits() {
    const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
    sessionStorage.setItem("visits", String(visits));
    setText("#visits-count", visits);
    console.log("Загрузок в этой вкладке:", visits);
}
