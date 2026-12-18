const modal = document.getElementById("modal");

const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

const reviewForm = document.getElementById("reviewForm");

// Відкрити модальне вікно
openModal.addEventListener("click", () => {
    modal.classList.add("active");
});

// Закрити модальне вікно
closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
});

// Закриття при натисканні поза вікном
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.classList.remove("active");
    }
});

// Відправка форми
reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();

    alert("Дякуємо за ваш відгук!");

    reviewForm.reset();
    modal.classList.remove("active");
});