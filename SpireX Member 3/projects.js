// ===== DATA: edit only this part to add your real content =====
// To use a real picture, add image: "images/name.jpg" to a project.
const projects = [
  { title: "Portfolio Website", category: "Web", icon: "💻",
    summary: "A responsive personal portfolio for showcasing skills and work.",
    details: "A multi-section portfolio that adapts to mobile, tablet and desktop screens.",
    features: ["Responsive layout", "Project gallery", "Contact section"],
    tech: ["HTML5", "CSS3", "JavaScript"] },
  { title: "Online Store Front", category: "Web", icon: "🛒",
    summary: "A shopping page with product cards and a cart.",
    details: "A front-end store where visitors browse products and add them to a cart.",
    features: ["Product cards", "Add to cart", "Total price calculation"],
    tech: ["HTML5", "CSS3", "JavaScript"] },
  { title: "Task Manager App", category: "App", icon: "✅",
    summary: "Plan daily tasks and track what is completed.",
    details: "A to-do application that saves tasks in the browser.",
    features: ["Add and delete tasks", "Mark as done", "Saved with localStorage"],
    tech: ["JavaScript", "localStorage"] },
  { title: "Weather App", category: "App", icon: "⛅",
    summary: "Check the weather for a chosen city.",
    details: "An app interface that shows temperature and conditions using sample data.",
    features: ["City search", "Weather icons", "Clean mobile layout"],
    tech: ["HTML5", "CSS3", "JavaScript"] },
  { title: "Brand Identity Kit", category: "Design", icon: "🎨",
    summary: "Logo, colour palette and typography for a sample brand.",
    details: "A design project that defines a consistent visual identity.",
    features: ["Logo concepts", "Colour system", "Social media templates"],
    tech: ["Figma"] },
  { title: "Mobile App UI", category: "Design", icon: "📱",
    summary: "Screen designs for a student learning app.",
    details: "A clickable prototype covering sign in, course list and progress screens.",
    features: ["Wireframes", "Prototype", "Reusable components"],
    tech: ["Figma"] }
];

const achievements = [
  { icon: "🏆", title: "Hackathon Recognition", text: "Student teams recognised for creative solutions.", when: "Sample entry" },
  { icon: "🎓", title: "Internship Completion", text: "Certificates awarded to interns who finish their program.", when: "Sample entry" },
  { icon: "🌟", title: "Best Project Award", text: "Outstanding work highlighted at the end of each batch.", when: "Sample entry" }
];

const stories = [
  { icon: "👩‍💻", title: "Student A (sample)", text: "Started with basic HTML and went on to build a complete responsive website.", when: "Frontend Development" },
  { icon: "👨‍🎨", title: "Student B (sample)", text: "Built a design portfolio during the internship and began freelance work.", when: "UI/UX Design" },
  { icon: "👩‍🔬", title: "Student C (sample)", text: "Led a small team project and improved communication and coding skills.", when: "App Development" }
];

// ===== LOGIC =====
const $ = (id) => document.getElementById(id);
let activeCategory = "All";

// Creates an element with an optional class and text
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// Placeholder picture, used until a real image is added
function imageFor(project) {
  if (project.image) return project.image;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360">
    <rect width="640" height="360" fill="#dfe5fb"/>
    <text x="320" y="220" font-size="120" text-anchor="middle">${project.icon}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function renderFilters() {
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  categories.forEach((category) => {
    const button = el("button", "filter", category);
    button.type = "button";
    button.dataset.category = category;
    button.addEventListener("click", () => {
      activeCategory = category;
      renderProjects();
    });
    $("filters").append(button);
  });
}

function renderProjects() {
  const query = $("search").value.trim().toLowerCase();
  const visible = projects.filter((p) =>
    (activeCategory === "All" || p.category === activeCategory) &&
    [p.title, p.summary, ...p.tech].join(" ").toLowerCase().includes(query)
  );

  $("projectGrid").replaceChildren(...visible.map((project) => {
    const card = el("article", "card");
    const image = el("img");
    image.src = imageFor(project);
    image.alt = project.title;

    const body = el("div", "card-body");
    const button = el("button", "btn", "View Details");
    button.type = "button";
    button.addEventListener("click", () => openModal(project));
    body.append(el("span", "tag", project.category), el("h3", "", project.title),
                el("p", "", project.summary), button);

    card.append(image, body);
    return card;
  }));

  $("count").textContent = visible.length
    ? `Showing ${visible.length} of ${projects.length} projects`
    : "No projects found. Try another search or category.";

  document.querySelectorAll(".filter").forEach((button) => {
    const active = button.dataset.category === activeCategory;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  });
}

function openModal(project) {
  $("modalImage").src = imageFor(project);
  $("modalImage").alt = project.title;
  $("modalCategory").textContent = project.category;
  $("modalTitle").textContent = project.title;
  $("modalDetails").textContent = project.details;
  $("modalFeatures").replaceChildren(...project.features.map((f) => el("li", "", f)));
  $("modalTech").replaceChildren(...project.tech.map((t) => el("span", "tag", t)));
  $("modal").showModal();
}

function renderInfoCards(containerId, items) {
  $(containerId).replaceChildren(...items.map((item) => {
    const card = el("article", "card info");
    card.append(el("span", "icon", item.icon), el("h3", "", item.title),
                el("p", "", item.text), el("small", "", item.when));
    return card;
  }));
}

$("search").addEventListener("input", renderProjects);
$("closeModal").addEventListener("click", () => $("modal").close());
// Clicking the dark background closes the popup
$("modal").addEventListener("click", (event) => {
  if (event.target === $("modal")) $("modal").close();
});

$("year").textContent = new Date().getFullYear();
renderFilters();
renderProjects();
renderInfoCards("achievementGrid", achievements);
renderInfoCards("storyGrid", stories);
