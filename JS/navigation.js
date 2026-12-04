const button = document.querySelector(".menu-button");
const list = document.querySelector("#primary-nav");

// Enable JS navigation styles
document.documentElement.classList.add("js");

// Keep the menu state and ARIA attribute together
function setMenuOpen(isOpen) {
    button.setAttribute("aria-expanded", String(isOpen));
    list.dataset.open = String(isOpen);
}

//Start with menu closed
setMenuOpen(false);

// Open and close the menu
button.addEventListener("click", function() {
    const isOpen= button.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
});

// Close the menu with Escape
document.addEventListener("keydown", function(event) {
    if (
        event.key === "Escape" &&
        button.getAttribute("aria-expanded") === "true"
    ) {
        setMenuOpen(false);
        button.focus();
    }
});