const output = document.querySelector("#output");

function log(text) {
    output.textContent += text + "\n";
    console.log(text);
}

// После перезагрузки значение должно остаться
log("persist после загрузки: " + localStorage.getItem("persist"));

document.querySelector("#save").addEventListener("click", () => {
    localStorage.setItem("persist", "42");
    log("Сохранено persist = 42. Нажмите F5.");
});

document.querySelector("#run").addEventListener("click", () => {
    // Защита: не выполнять clear() на origin рабочего сайта
    if (["theme", "filters", "favorites", "draft"].some(key => localStorage.getItem(key) !== null)) {
        log("Здесь есть настройки сайта — запустите тест на другом порту.");
        return;
    }
    localStorage.setItem("demo", "42");
    log('setItem("demo", "42")');
    log('getItem("demo") = ' + localStorage.getItem("demo"));
    log("key(0) = " + localStorage.key(0));
    log("length = " + localStorage.length);
    localStorage.removeItem("demo");
    log('removeItem("demo"), getItem("demo") = ' + localStorage.getItem("demo"));
    localStorage.clear();
    log("clear(), length = " + localStorage.length);
});
