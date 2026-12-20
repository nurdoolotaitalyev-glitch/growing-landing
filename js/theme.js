// Лаб. 11 и 14: тёмная тема с сохранением выбора — обе страницы
export function initTheme() {
    const themeBtn = document.querySelector(".theme-toggle");
    if (themeBtn === null) return;

    // Одна функция отвечает за класс, иконку и aria-атрибуты
    function applyTheme(dark) {
        document.body.classList.toggle("dark", dark);
        themeBtn.textContent = dark ? "☀" : "☾";
        themeBtn.setAttribute("aria-label", dark ? "Переключить на светлую тему" : "Переключить на тёмную тему");
        themeBtn.setAttribute("aria-pressed", String(dark));
    }

    applyTheme(localStorage.getItem("theme") === "dark");

    themeBtn.addEventListener("click", () => {
        const dark = !document.body.classList.contains("dark");
        applyTheme(dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
    });
}
