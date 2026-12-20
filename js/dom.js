// Безопасная запись текста: если элемента нет на странице, ничего не делаем.
export function setText(selector, value) {
    const element = document.querySelector(selector);
    if (element !== null) {
        element.textContent = value;
    }
}
