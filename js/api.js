// Лаб. 15, задание 03: универсальная загрузка JSON.
// Один и тот же код используется для локальных файлов и для внешнего API.

// fetch() не считает HTTP-ошибку (404, 500) ошибкой Promise — поэтому проверяем response.ok
export async function requestJSON(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error("HTTP " + response.status);
    }
    if (response.status === 204) {
        return null;                              // 204 No Content: тела нет, json() вызывать нельзя
    }
    return response.json();
}

// Относительный адрес fetch считается от страницы (index.html), а не от этого файла
export function loadJSON(file) {
    return requestJSON("./data/" + file);
}
