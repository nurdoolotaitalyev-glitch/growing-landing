// Лаб. 15, задание 08: учебный модуль для проверки HTTP-методов JSONPlaceholder.
// Он подключается ТОЛЬКО страницей api-demo.html и не запускается при открытии сайта.
// JSONPlaceholder имитирует изменения: данные не сохраняются.
import { requestJSON } from "./api.js";

const base = "https://jsonplaceholder.typicode.com/posts";
const headers = { "Content-Type": "application/json" };
const post = { title: "Demo", body: "Text", userId: 1 };

const output = document.querySelector("#demo-output");

function print(label, value) {
    console.log(label, value);
    if (output !== null) {
        output.textContent += label + " " + JSON.stringify(value) + "\n";
    }
}

export async function demo() {
    print("GET /posts/1 ->", await requestJSON(base + "/1"));
    for (const method of ["POST", "PUT", "PATCH"]) {
        const url = method === "POST" ? base : base + "/1";
        const body = method === "PATCH" ? { title: "New" } : post;
        print(method + " ->", await requestJSON(url, {
            method, headers, body: JSON.stringify(body)
        }));
    }
    print("DELETE /posts/1 ->", await requestJSON(base + "/1", { method: "DELETE" }));
}

const runButton = document.querySelector("#run-demo");
if (runButton !== null) {
    runButton.addEventListener("click", () => {
        runButton.disabled = true;
        output.textContent = "";
        demo()
            .catch(error => print("Ошибка:", error.message))
            .finally(() => { runButton.disabled = false; });
    });
}
