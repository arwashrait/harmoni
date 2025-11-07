var icon = document.getElementById("ModeIcon");
var logo = document.getElementById("logo");

function toggleDarkMode() {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
        icon.className = "fa-regular fa-sun fa-xl";
        icon.style = "color: #ffffff;";
        logo.src = "images/logoWhite.png";
        localStorage.setItem("darkMode", "true"); // Save dark mode preference
    } else {
        icon.className = "fa-regular fa-moon fa-xl";
        icon.style = "color: #000000;";
        logo.src = "images/logoBlack.png";
        localStorage.setItem("darkMode", "false"); // Save light mode preference
    }
}

icon.onclick = toggleDarkMode;

// Check for existing preference on page load
if (localStorage.getItem("darkMode") === "true") {
    toggleDarkMode(); // Apply dark mode if previously selected
}

const shopButton = document.getElementById('shop-button');

shopButton.addEventListener('click', () => {
  alert('Added to cart!');
});