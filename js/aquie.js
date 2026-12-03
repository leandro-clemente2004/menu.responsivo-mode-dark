var menuContainer = document.querySelector(".navbar-container");
var menuBtn = document.querySelector(".navbar-header .logo .menuBtn img");
var toggleBtn = document.querySelector(".btn-container .button");
var darModeText = document.querySelector(".dark-light-mode .text");
var body = document.querySelector("body");

menuBtn.addEventListener("click", menuToggle);
toggleBtn.addEventListener("click", darkMode);
function menuToggle() {
  menuContainer.classList.toggle("active");
}

function darkMode() {
  toggleBtn.classList.toggle("active");
  body.classList.toggle('active');
  if(darModeText.innerHTML == 'Dark Mode') {
    darkModeText.innerHTML = 'Light Mode';
  }
  else {
    darModeText.innerHTML = 'Dark Mode';
  }
}