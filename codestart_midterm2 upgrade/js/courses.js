// R3: Renders course cards from the courses array and filters them by search/category.
const courseList = document.querySelector("#course-list");
const searchInput = document.querySelector("#course-search");
const filterButtons = document.querySelectorAll(".filter-button");
const noCoursesMessage = document.querySelector("#no-courses");
const courseCount = document.querySelector("#course-count");

let selectedCategory = "all";

function createCourseCard(course) {
  const article = document.createElement("article");
  article.classList.add("card", "course-card");
  article.id = course.id === 1 ? "web" : course.id === 2 ? "python" : course.id === 3 ? "design" : `course-${course.id}`;

  const icon = document.createElement("div");
  icon.classList.add("thumb");
  icon.textContent = course.icon;
  icon.setAttribute("aria-hidden", "true");

  const title = document.createElement("h3");
  title.textContent = course.name;

  const details = document.createElement("p");
  details.classList.add("course-meta");
  details.textContent = `${course.duration} · ${course.level} level`;

  const description = document.createElement("p");
  description.textContent = course.description;

  const footer = document.createElement("div");
  footer.classList.add("course-card-footer");

  const price = document.createElement("strong");
  price.classList.add("course-price");
  price.textContent = `$${course.price}`;

  const enrollLink = document.createElement("a");
  enrollLink.classList.add("btn", "small-btn");
  enrollLink.href = "about.html#contact";
  enrollLink.textContent = "Enroll";

  footer.append(price, enrollLink);
  article.append(icon, title, details, description, footer);

  return article;
}

function renderCourses() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const matchingCourses = courses.filter((course) => {
    const matchesCategory = selectedCategory === "all" || course.category === selectedCategory;
    const searchableText = `${course.name} ${course.description} ${course.level}`.toLowerCase();
    const matchesSearch = searchableText.includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  courseList.replaceChildren();

  matchingCourses.forEach((course) => {
    courseList.append(createCourseCard(course));
  });

  noCoursesMessage.hidden = matchingCourses.length !== 0;
  courseCount.textContent = `Showing ${matchingCourses.length} of ${courses.length} courses`;
}

searchInput.addEventListener("input", renderCourses);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    renderCourses();
  });
});

renderCourses();
