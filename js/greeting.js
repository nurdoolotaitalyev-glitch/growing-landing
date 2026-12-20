// Лекция №12: приветствие посетителя — функции и return
export function initGreeting() {
    const visitorNameInput = document.querySelector("#visitor-name");
    const greetButton = document.querySelector("#greet-button");
    const greetingMessage = document.querySelector("#greeting-message");

    if (visitorNameInput === null || greetButton === null || greetingMessage === null) return;
    visitorNameInput.disabled = false;

    function createGreetingMessage(name) {
        const cleanName = name.trim().replace(/\s+/g, " ");
        if (cleanName === "") return "";
        return `Привет, ${cleanName}! Рад знакомству! 👋`;
    }

    function updateGreetButton() {
        greetButton.disabled = visitorNameInput.value.trim().length === 0;
    }

    function greetVisitor() {
        const message = createGreetingMessage(visitorNameInput.value);
        if (message === "") return;
        greetingMessage.textContent = message;
    }

    visitorNameInput.addEventListener("input", updateGreetButton);
    greetButton.addEventListener("click", greetVisitor);
    visitorNameInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !greetButton.disabled) {
            event.preventDefault();
            greetVisitor();
        }
    });

    updateGreetButton();
}
