// Лаб. 11: FAQ-аккордеон — открыть/закрыть, только один открыт, значки и aria
export function initFAQ() {
    const questions = document.querySelectorAll(".faq-question");
    console.log("Найдено вопросов FAQ:", questions.length);
    for (const btn of questions) {
        console.log("Вопрос:", btn.firstChild.textContent.replace(/\s+/g, " ").trim());
    }

    function setFaqState(item, isOpen) {
        const button = item.querySelector(".faq-question");
        item.classList.toggle("active", isOpen);
        button.setAttribute("aria-expanded", String(isOpen));
        button.querySelector("span").textContent = isOpen ? "−" : "+";
    }

    for (const button of questions) {
        button.addEventListener("click", () => {
            const item = button.closest(".faq-item");
            const wasOpen = item.classList.contains("active");

            // Сначала закрываем все остальные вопросы
            for (const other of questions) {
                setFaqState(other.closest(".faq-item"), false);
            }
            // Открываем текущий, если он был закрыт (повторный клик закрывает)
            setFaqState(item, !wasOpen);
        });
    }
}
