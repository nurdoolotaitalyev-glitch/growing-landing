// 13. Создаёт и возвращает карточку услуги из пяти элементов
function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    // Лаб. 13, задание 14: кнопка «Заказать»; значение услуги хранится в data-service
    const orderButton = document.createElement("button");
    orderButton.type = "button";
    orderButton.classList.add("service-order");
    orderButton.dataset.service = service.value;
    orderButton.textContent = "Заказать";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(orderButton);
    card.appendChild(arrow);
    return card;
}

// Выводит все карточки услуг на страницу
function renderServices(services) {
    const container = document.querySelector("#services-list");
    if (container === null) return;
    container.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        container.appendChild(createServiceCard(services[i], i));
    }
}

// Лаб. 15, задание 05: получает данные из services.json и вызывает существующий рендер
export function setServices(items) {
    renderServices(items);
}
