import { resources } from "../data/resources.js";

const resourcesSection = document.querySelector(".resources-section");

const getResources = () => {
  if (!resourcesSection) {
    return;
  }

  const tabsHTML = `
    <div class="resources-tab">
     ${resources
       .map(
         (category, index) => ` 
        <button class="tab-btn ${index === 0 ? "active" : ""}" 
        data-category="${index}">${category.category}
        </button>`,
       )
       .join("")}

    </div>
`;

  const panelHTML = `
  <div class="tabs-content">
  ${resources
    .map(
      (category, index) => `
    <div class="tab-panel ${index === 0 ? "active" : ""}"  data-panel="${index}"> 
  <div class="resources-grid">
  ${category.items
    .map(
      (item) => `<a href="${item.url}" 
      target="_blank"
      rel="noopener noreferrer" 
      class="resource-card">
  <h3>${item.title}</h3>
  <p>${item.note}</p>
  </a>
  `,
    )
    .join("")}
  </div> 
  </div>`,
    )
    .join("")}
  </div>
  `;

  resourcesSection.insertAdjacentHTML("beforeend", tabsHTML);
  resourcesSection.insertAdjacentHTML("beforeend", panelHTML);

  const allButtons = resourcesSection.querySelectorAll(".tab-btn");
  const allPanels = resourcesSection.querySelectorAll(".tab-panel");

  allButtons.forEach((outerBtn) => {
    outerBtn.addEventListener("click", () => {
      const categoryIndex = outerBtn.dataset.category;

      allButtons.forEach((innerBtn) => innerBtn.classList.remove("active"));
      allPanels.forEach((panel) => panel.classList.remove("active"));

      outerBtn.classList.add("active");

      resourcesSection
        .querySelector(`[data-panel="${categoryIndex}"]`)
        .classList.add("active");
    });
  });
};

export { getResources };
