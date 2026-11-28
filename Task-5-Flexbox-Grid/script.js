
/* =========================================
   FLOWSPACE - INTERACTIVE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  const modalOverlay = document.getElementById("modalOverlay");
  const openModal = document.getElementById("openModal");
  const closeModal = document.getElementById("closeModal");
  const projectForm = document.getElementById("projectForm");
  const projectsGrid = document.getElementById("projectsGrid");
  const projectFilter = document.getElementById("projectFilter");
  const searchInput = document.getElementById("searchInput");
  const emptyProjects = document.getElementById("emptyProjects");
  const toast = document.getElementById("toast");

  let toastTimer;

  // TOAST NOTIFICATION
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  // SIDEBAR MOBILE TOGGLE
  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-link").forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
      sidebar.classList.remove("open");
    });
  });

  // MODAL CONTROLS
  function showModal() {
    modalOverlay.classList.add("show");
    modalOverlay.setAttribute("aria-hidden", "false");

    setTimeout(() => {
      document.getElementById("projectName").focus();
    }, 100);
  }

  function hideModal() {
    modalOverlay.classList.remove("show");
    modalOverlay.setAttribute("aria-hidden", "true");
  }

  openModal.addEventListener("click", showModal);
  closeModal.addEventListener("click", hideModal);

  modalOverlay.addEventListener("click", event => {
    if (event.target === modalOverlay) {
      hideModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      hideModal();
      sidebar.classList.remove("open");
    }
  });

  // PROJECT SEARCH AND FILTER
  function filterProjects() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedStatus = projectFilter.value;

    const cards = projectsGrid.querySelectorAll(".project-card");
    let visibleCount = 0;

    cards.forEach(card => {
      const projectName = card.dataset.name.toLowerCase();
      const projectStatus = card.dataset.status;

      const matchesSearch = projectName.includes(searchTerm);
      const matchesStatus =
        selectedStatus === "all" ||
        projectStatus === selectedStatus;

      const shouldShow = matchesSearch && matchesStatus;

      card.hidden = !shouldShow;

      if (shouldShow) visibleCount++;
    });

    emptyProjects.hidden = visibleCount !== 0;
  }

  searchInput.addEventListener("input", filterProjects);
  projectFilter.addEventListener("change", filterProjects);

  // ADD NEW PROJECT
  projectForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("projectName").value.trim();
    const category = document.getElementById("projectCategory").value;
    const status = document.getElementById("projectStatus").value;

    if (!name) {
      showToast("Please enter a project name.");
      return;
    }

    const project = document.createElement("article");

    project.className = "project-card";
    project.dataset.status = status;
    project.dataset.name = name;

    const categorySymbols = {
      DESIGN: "✳",
      DEVELOPMENT: "⌘",
      MARKETING: "✺",
      PRODUCT: "◈"
    };

    const categoryClasses = {
      DESIGN: "art-one",
      DEVELOPMENT: "art-two",
      MARKETING: "art-three",
      PRODUCT: "art-four"
    };

    const statusClasses = {
      "In progress": "status-progress",
      "Planning": "status-planning",
      "Completed": "status-completed"
    };

    const progressValues = {
      "In progress": 50,
      "Planning": 10,
      "Completed": 100
    };

    const progress = progressValues[status];

    project.innerHTML = `
      <div class="project-card-top">
        <div class="project-art ${categoryClasses[category]}">
          ${categorySymbols[category]}
        </div>
        <button class="card-menu" aria-label="More options">···</button>
      </div>

      <span class="project-category">${category}</span>
      <h3></h3>
      <p>A new project added to your creative workspace.</p>

      <div class="project-meta">
        <span class="status ${statusClasses[status]}">● ${status}</span>
        <span>New</span>
      </div>

      <div class="progress-heading">
        <span>Progress</span>
        <strong>${progress}%</strong>
      </div>

      <div class="progress-track">
        <span style="width:${progress}%"></span>
      </div>

      <div class="project-footer">
        <div class="avatar-stack">
          <span class="mini-avatar avatar-a">AS</span>
        </div>
        <span class="task-total">0 tasks</span>
      </div>
    `;

    // Use textContent for user-provided project names.
    project.querySelector("h3").textContent = name;

    projectsGrid.prepend(project);

    projectForm.reset();
    hideModal();

    searchInput.value = "";
    projectFilter.value = "all";

    filterProjects();
    showToast("Your new project was created!");
  });

  // TASK CHECKLIST
  const taskCheckboxes = document.querySelectorAll(
    ".task-item input[type='checkbox']"
  );

  const completedStat = document.getElementById("completedStat");
  const taskProgressText = document.getElementById("taskProgressText");
  const taskPercent = document.getElementById("taskPercent");
  const taskProgressBar = document.getElementById("taskProgressBar");

  function updateTaskProgress() {
    const total = taskCheckboxes.length;

    const completed = [...taskCheckboxes].filter(
      checkbox => checkbox.checked
    ).length;

    const percentage = Math.round((completed / total) * 100);

    taskProgressText.textContent = `${completed} of ${total} completed`;
    taskPercent.textContent = `${percentage}%`;
    taskProgressBar.style.width = `${percentage}%`;

    taskCheckboxes.forEach(checkbox => {
      checkbox.closest(".task-item").classList.toggle(
        "completed-task",
        checkbox.checked
      );
    });

    completedStat.textContent = String(24 + completed - 2).padStart(2, "0");
  }

  taskCheckboxes.forEach(checkbox => {
    checkbox.addEventListener("change", () => {
      updateTaskProgress();

      showToast(
        checkbox.checked
          ? "Task marked as completed!"
          : "Task moved back to pending."
      );
    });
  });

  // VIEW ALL PROJECTS
  document.getElementById("viewAll").addEventListener("click", () => {
    searchInput.value = "";
    projectFilter.value = "all";
    filterProjects();

    document.getElementById("projects").scrollIntoView({
      behavior: "smooth"
    });

    showToast("Showing all projects.");
  });

  // ACTIVITY BUTTON
  document.getElementById("activityMore").addEventListener("click", () => {
    showToast("You're viewing the latest workspace activity.");
  });

  // NOTIFICATION BUTTON
  document.querySelector(".notification-button").addEventListener(
    "click",
    () => {
      showToast("You're all caught up!");
    }
  );

  // INITIALIZE
  updateTaskProgress();
  filterProjects();

});
