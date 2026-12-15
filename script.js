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

        if (name.value.trim() === "") {
            alert("Please enter your name.");
            name.focus();
            return;
        }

        if (!email.value.includes("@")) {
            alert("Please enter a valid email address.");
            email.focus();
            return;
        }

        if (message.value.trim() === "") {
            alert("Please enter a message.");
            message.focus();
            return;
        }

        alert("Thank you for contacting Twin Cities Animal Rescue!");
        contactForm.reset();
    });
});