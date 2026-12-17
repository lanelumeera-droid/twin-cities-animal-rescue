// Twin Cities Animal Rescue
// Touchstone 4: Interactivity and Client-Side Data

const animals = [
    { id: "dog", name: "Featured Dog" },
    { id: "cat", name: "Featured Cat" }
];

let favorites = JSON.parse(
    localStorage.getItem("favorites") || "[]"
);

function saveFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    displayFavorites();
}

function displayFavorites() {
    const list = document.getElementById("favorites-list");

    if (!list) return;

    list.textContent = "";

    animals.forEach(animal => {
        if (favorites.includes(animal.id)) {
            const item = document.createElement("li");
            item.textContent = animal.name;
            list.appendChild(item);
        }
    });

    if (favorites.length === 0) {
        list.textContent = "No favorites saved yet.";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    displayFavorites();

    document.querySelectorAll("[data-animal]").forEach(button => {
        button.addEventListener("click", () => {
            saveFavorite(button.dataset.animal);
        });
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    if (!name || !email || !subject || !message) return;

    subject.value = localStorage.getItem("savedSubject") || subject.value;

    subject.addEventListener("change", function () {
        localStorage.setItem("savedSubject", subject.value);
    });

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

     contactForm.querySelectorAll(".field-error").forEach(error => error.remove());

let valid = true;

function showError(field, text) {
    const error = document.createElement("span");
    error.className = "field-error";
    error.style.color = "#b00020";
    error.style.display = "block";
    error.textContent = text;
    field.after(error);
    valid = false;
}

if (name.value.trim() === "") {
    showError(name, "Please enter your full name.");
}

if (email.value.trim() === "" || !email.validity.valid) {
    showError(email, "Please enter a valid email address.");
}

if (message.value.trim() === "") {
    showError(message, "Please enter a message.");
}

if (subject.value === "") {
    showError(subject, "Please select a reason for contact.");
}

if (!valid) return;

        alert("Thank you for contacting Twin Cities Animal Rescue!");
        contactForm.reset();
    });
});