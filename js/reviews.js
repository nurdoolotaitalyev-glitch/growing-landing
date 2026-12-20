// Лаб. 11, 14 и 15: слайдер отзывов. Данные приходят из data/reviews.json.
let reviews = [];
let currentIndex = 0;
let intervalId = null;
let hovered = false;

let reviewText = null;
let authorName = null;
let authorAvatar = null;
let ratingEl = null;
let counterEl = null;

function renderSlide() {
    const review = reviews[currentIndex];
    if (reviewText === null || review === undefined) return;

    reviewText.textContent = "«" + review.text + "»";
    authorName.textContent = review.author;
    // Инициалы для аватара: «Алина М.» → «АМ»
    authorAvatar.textContent = review.author
        .split(" ")
        .map((part) => part.charAt(0))
        .join("");

    // Звёзды через textContent + repeat() (без вставки HTML)
    ratingEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    ratingEl.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");

    // Счётчик в формате 01 / 03
    counterEl.textContent =
        String(currentIndex + 1).padStart(2, "0") + " / " +
        String(reviews.length).padStart(2, "0");
}

function nextSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

// Лаб. 14, задания 9–10: автопрокрутка каждые 5 секунд
function startSlider() {
    if (intervalId !== null || reviews.length === 0) return;   // второй интервал не создаётся
    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;                        // clearInterval сам переменную не сбрасывает
}

// Лаб. 15, задание 05: новые данные -> сброс индекса, рендер, запуск таймера (если отзывы есть)
export function setReviews(items) {
    reviews = items;
    currentIndex = 0;
    stopSlider();
    renderSlide();
    if (!hovered) startSlider();
}

// Обработчики навешиваются один раз
export function initReviews() {
    reviewText = document.querySelector("#review-text");
    authorName = document.querySelector("#review-author");
    authorAvatar = document.querySelector(".review-avatar");
    ratingEl = document.querySelector(".review-stars");
    counterEl = document.querySelector("#review-counter");
    const btnPrev = document.querySelector("#prev-review");
    const btnNext = document.querySelector("#next-review");
    const slider = document.querySelector(".reviews-slider");
    if (reviewText === null || btnPrev === null || btnNext === null || slider === null) return;

    btnPrev.addEventListener("click", prevSlide);
    btnNext.addEventListener("click", nextSlide);
    slider.addEventListener("mouseenter", () => {
        hovered = true;
        stopSlider();
    });
    slider.addEventListener("mouseleave", () => {
        hovered = false;
        startSlider();
    });
}
