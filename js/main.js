import { header, footer, icon } from "./templates/template.js";
import darkMode from "./utils/darkMode.js";
import menu from "./utils/menu.js";
import getSkills from "./utils/skillsList.js";
import getCheatsheets from "./utils/cheatsheetsList.js";
import { getResources } from "./utils/resourcesGenerator.js";
import getWeather from "./utils/weather.js";

const siteHeader = document.querySelector("header");
const siteFooter = document.querySelector("footer");
const siteTitle = document.querySelector("head");

if (siteHeader) {
  siteHeader.innerHTML = header;
}

if (siteFooter) {
  siteFooter.innerHTML = footer;
}

if (siteTitle) {
  siteTitle.insertAdjacentHTML("beforeend", icon);
}

darkMode();
menu();
getSkills();
getCheatsheets();
getResources();
getWeather();
