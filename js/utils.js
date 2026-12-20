// Лаб. 14, задание 11: универсальный Debounce.
// Rest (...args) собирает аргументы в массив, Spread передаёт их в функцию.
export function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}
