// Единственная точка входа: index.html и about.html подключают только этот файл
// через <script type="module">. Остальные модули импортируются автоматически.
import {initTheme} from "./theme.js";
import {initVisits} from "./storage.js";
import {initAbout} from "./about.js";
import {initProfile} from "./profile.js";
import {initFAQ} from "./faq.js";
import {initGreeting} from "./greeting.js";
import {initForm} from "./form.js";
import {initReviews} from "./reviews.js";
import {initProjects} from "./projects.js";
import {initContent, reload} from "./content.js";
import {initBlog, loadBlog} from "./blog.js";

console.log("Growing Landing: JavaScript подключён");

async function init() {
    // Все init-функции вызываются по одному разу: обработчики не дублируются
    initTheme();
    initVisits();
    initAbout();
    initProfile();
    initFAQ();
    initGreeting();
    initForm();
    initReviews();
    initProjects();                 // восстанавливает фильтры ДО первого рендера
    initContent();
    initBlog();
    // Локальные данные и Blog загружаются независимо: ошибка одного не блокирует другой
    await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);
