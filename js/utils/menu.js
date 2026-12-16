const menu = () => {
  const btnHamburger = document.querySelector("#btn-hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (btnHamburger) {
    btnHamburger.addEventListener("click", () => {
      btnHamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
    });
  }

  const links = navLinks.querySelectorAll("a");
  const darkModeIcons = navLinks.querySelectorAll("button");

  darkModeIcons.forEach((icon) => {
    icon.addEventListener("click", () => {
      navLinks.classList.remove("active");
      btnHamburger.classList.remove("active");
    });
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      btnHamburger.classList.remove("active");
      navLinks.classList.remove("active");
    });
  });

  document.addEventListener("click", (event) => {
    const menuClick = navLinks.contains(event.target);
    const btnClick = btnHamburger.contains(event.target);

    if (!menuClick && !btnClick) {
      navLinks.classList.remove("active");
      btnHamburger.classList.remove("active");
    }
  });
};

export default menu;
