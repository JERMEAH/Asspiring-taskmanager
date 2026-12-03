(() => {
  const STORAGE_KEY = "aspirining_workspace_v1";

  const COLUMNS = [
    { id: "todo", label: "To Do", badgeClass: "status-todo" },
    { id: "in-progress", label: "In Progress", badgeClass: "status-in-progress" },
    { id: "completed", label: "Completed", badgeClass: "status-completed" },
    { id: "overdue", label: "Overdue", badgeClass: "status-overdue" }
  ];

  const PRIORITY_RANK = { High: 3, Medium: 2, Low: 1 };

  const PROJECT_THEMES = {
    "Google Dashboard": { abbr: "G", bg: "#4285F4" },
    "Grab Map App": { abbr: "Gr", bg: "#00B14F" },
    "Dribbble": { abbr: "Dr", bg: "#EA4C89" },
    "Netflix": { abbr: "N", bg: "#E50914" },
    "Nvidia": { abbr: "Nv", bg: "#76B900" },
    "Behance": { abbr: "Bē", bg: "#1769FF" },
    "Amazon Dashboard": { abbr: "a", bg: "#111827" },
    "Microsoft": { abbr: "Ms", bg: "#00A4EF" },
    "Apple": { abbr: "Ap", bg: "#1F2937" },
    "Lego": { abbr: "L", bg: "#D01012" },
    "Facebook Dashboard": { abbr: "f", bg: "#1877F2" },
    "Capcut": { abbr: "Cc", bg: "#111827" }
  };

  const INITIAL_TASKS = [
    // To Do (3)
    {
      id: "t1",
      project: "Google Dashboard",
      title: "Copywriting Review",
      dueDate: "2026-01-24",
      priority: "Medium",
      status: "todo"
    },
    {
      id: "t2",
      project: "Grab Map App",
      title: "UX Audit",
      dueDate: "2026-01-25",
      priority: "Medium",
      status: "todo"
    },
    {
      id: "t3",
      project: "Dribbble",
      title: "Sprint Planning",
      dueDate: "2026-01-30",
      priority: "Medium",
      status: "todo"
    },
    // In Progress (3)
    {
      id: "t4",
      project: "Netflix",
      title: "Wireframe v2 Upload",
      dueDate: "2026-01-17",
      priority: "Low",
      status: "in-progress"
    },
    {
      id: "t5",
      project: "Nvidia",
      title: "QA Testing",
      dueDate: "2026-01-17",
      priority: "Low",
      status: "in-progress"
    },
    {
      id: "t6",
      project: "Behance",
      title: "Prototype Review",
      dueDate: "2026-01-18",
      priority: "Medium",
      status: "in-progress"
    },
    // Completed (5)
    {
      id: "t7",
      project: "Amazon Dashboard",
      title: "Design System Audit",
      dueDate: "2026-01-10",
      priority: "High",
      status: "completed"
    },
    {
      id: "t8",
      project: "Microsoft",
      title: "Landing Page Copywriting",
      dueDate: "2026-01-12",
      priority: "High",
      status: "completed"
    },
    {
      id: "t9",
      project: "Apple",
      title: "Mobile App Redesign",
      dueDate: "2026-01-14",
      priority: "High",
      status: "completed"
    },
    {
      id: "t10",
      project: "Lego",
      title: "Review Landing Page",
      dueDate: "2026-01-04",
      priority: "Medium",
      status: "completed"
    },
    {
      id: "t11",
      project: "Google Dashboard",
      title: "Iconography Cleanup",
      dueDate: "2026-01-02",
      priority: "Low",
      status: "completed"
    },
    // Overdue (2)
    {
      id: "t12",
      project: "Facebook Dashboard",
      title: "Ad Campaign Metrics Fix",
      dueDate: "2026-01-10",
      priority: "Low",
      status: "overdue"
    },
    {
      id: "t13",
      project: "Capcut",
      title: "Promo Reel Export",
      dueDate: "2026-01-10",
      priority: "Low",
      status: "overdue"
    }
  ];

  const DEFAULT_INTEGRATIONS = [
    { id: "slack", name: "Slack", desc: "Real-time task & status notifications in channels.", connected: true },
    { id: "figma", name: "Figma", desc: "Embed live design frames inside task cards.", connected: true },
    { id: "github", name: "GitHub", desc: "Link pull requests directly to In Progress tasks.", connected: true },
    { id: "gdrive", name: "Google Drive", desc: "Attach shared docs and audit spreadsheets.", connected: false },
    { id: "linear", name: "Linear", desc: "Two-way sprint issue sync across teams.", connected: false }
  ];

  let tasks = INITIAL_TASKS.map((t) => ({ ...t }));
  let integrations = DEFAULT_INTEGRATIONS.map((i) => ({ ...i }));

  const activityLog = [
    { time: "Just now", text: "Loaded Aspirining workspace with 13 sprint tasks." },
    { time: "Today, 14:10", text: "Completed \"Design System Audit\" in Amazon Dashboard." },
    { time: "Today, 11:45", text: "Moved \"Wireframe v2 Upload\" to In Progress (Netflix)." },
    { time: "Yesterday", text: "Added \"Sprint Planning\" to To Do (Dribbble)." }
  ];

  const teamMembers = [
    { name: "Ermiyas Muareta", role: "Lead Product", status: "Active", focus: "Design Systems & Strategy" },
    { name: "Maya Lin", role: "Product Designer", status: "Active", focus: "Netflix & Behance Prototypes" },
    { name: "Daniel Park", role: "Frontend Engineer", status: "In Review", focus: "Google Dashboard & Nvidia QA" },
    { name: "Sofia Alvarez", role: "UX Researcher", status: "Active", focus: "Grab Map App Audit" }
  ];

  const projectFiles = [
    { name: "Wireframe_v2_Flow.fig", project: "Netflix", size: "14.2 MB", updated: "17 Jan 2026" },
    { name: "Design_System_Audit.pdf", project: "Amazon Dashboard", size: "4.8 MB", updated: "10 Jan 2026" },
    { name: "Copywriting_Guidelines.docx", project: "Google Dashboard", size: "1.9 MB", updated: "24 Jan 2026" },
    { name: "Mobile_Redesign_Spec.fig", project: "Apple", size: "22.6 MB", updated: "14 Jan 2026" },
    { name: "Grab_Map_Usability.xlsx", project: "Grab Map App", size: "3.1 MB", updated: "25 Jan 2026" },
    { name: "Promo_Reel_Cut_v3.mp4", project: "Capcut", size: "48.4 MB", updated: "10 Jan 2026" }
  ];

  const PAGE_META = {
    "my-tasks": { title: "My Tasks", subtitle: "" },
    overview: { title: "Overview", subtitle: "Real-time snapshot across projects, velocity, and recent updates" },
    activity: { title: "Activity", subtitle: "Chronological log of workspace edits, moves, and settings" },
    projects: { title: "Projects", subtitle: "Track deliverable completion across active client workspaces" },
    calendar: { title: "Calendar", subtitle: "January 2026 deadline schedule — click any event to edit" },
    analytics: { title: "Analytics", subtitle: "Status distribution and priority balance across your backlog" },
    team: { title: "Team", subtitle: "Active collaborators and current sprint ownership" },
    files: { title: "Files", subtitle: "Recent design specs, audits, and project deliverables" },
    integrations: { title: "Integrations", subtitle: "Connect external tools to keep tasks and updates in sync" },
    settings: { title: "Settings", subtitle: "Customize workspace identity, profile details, and defaults" }
  };

  // DOM References
  const appShell = document.getElementById("appShell");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const sidebarTaskBadge = document.getElementById("sidebarTaskBadge");
  const brandHomeLink = document.getElementById("brandHomeLink");
  const brandNameEl = document.getElementById("brandName");

  const messagesBtn = document.getElementById("messagesBtn");
  const messagesPopover = document.getElementById("messagesPopover");
  const notificationsBtn = document.getElementById("notificationsBtn");
  const notificationsPopover = document.getElementById("notificationsPopover");
  const notificationsList = document.getElementById("notificationsList");
  const markAllReadBtn = document.getElementById("markAllReadBtn");
  const notifDot = document.getElementById("notifDot");

  const profileBtn = document.getElementById("profileBtn");
  const headerAvatar = document.getElementById("headerAvatar");
  const headerProfileName = document.getElementById("headerProfileName");
  const headerProfileRole = document.getElementById("headerProfileRole");

  const pageTitle = document.getElementById("pageTitle");
  const pageSubtitle = document.getElementById("pageSubtitle");
  const taskToolbar = document.getElementById("taskToolbar");
  const globalSearchInput = document.getElementById("globalSearchInput");
  const taskSearchInput = document.getElementById("taskSearchInput");
  const projectFilter = document.getElementById("projectFilter");
  const timeFilter = document.getElementById("timeFilter");
  const statusFilter = document.getElementById("statusFilter");
  const priorityFilter = document.getElementById("priorityFilter");
  const clearFiltersBtn = document.getElementById("clearFiltersBtn");

  const boardViewBtn = document.getElementById("boardViewBtn");
  const listViewBtn = document.getElementById("listViewBtn");
  const kanbanBoard = document.getElementById("kanbanBoard");
  const listView = document.getElementById("listView");
  const listViewBody = document.getElementById("listViewBody");
  const sectionView = document.getElementById("sectionView");

  const createTaskBtn = document.getElementById("createTaskBtn");
  const createMenuBtn = document.getElementById("createMenuBtn");
  const createMenuPopover = document.getElementById("createMenuPopover");
  const toastContainer = document.getElementById("toastContainer");

  // Modal Elements
  const taskModal = document.getElementById("taskModal");
  const modalTitle = document.getElementById("modalTitle");
  const taskForm = document.getElementById("taskForm");
  const taskIdInput = document.getElementById("taskIdInput");
  const taskTitleInput = document.getElementById("taskTitleInput");
  const taskProjectInput = document.getElementById("taskProjectInput");
  const taskDateInput = document.getElementById("taskDateInput");
  const taskStatusInput = document.getElementById("taskStatusInput");
  const taskPriorityInput = document.getElementById("taskPriorityInput");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const cancelModalBtn = document.getElementById("cancelModalBtn");

  const state = {
    activeNav: "my-tasks",
    calendarMode: "month",
    analyticsFocus: "all",
    view: "board",
    project: "all",
    time: "all",
    status: "all",
    priority: "all",
    search: "",
    openMenuTaskId: null,
    openColMenuStatus: null,
    draggedTaskId: null,
    notificationsRead: false,
    settingsSavedBanner: false,
    workspaceName: brandNameEl ? brandNameEl.textContent.trim() : "Aspirining",
    profileName: headerProfileName ? headerProfileName.textContent.trim() : "Ermiyas Muareta",
    profileRole: headerProfileRole ? headerProfileRole.textContent.trim() : "Lead Product"
  };

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (Array.isArray(saved.tasks)) tasks = saved.tasks;
      if (Array.isArray(saved.integrations)) integrations = saved.integrations;
      if (saved.workspaceName) state.workspaceName = saved.workspaceName;
      if (saved.profileName) state.profileName = saved.profileName;
      if (saved.profileRole) state.profileRole = saved.profileRole;
      if (saved.view === "board" || saved.view === "list") state.view = saved.view;
      if (typeof saved.notificationsRead === "boolean") {
        state.notificationsRead = saved.notificationsRead;
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          tasks,
          integrations,
          workspaceName: state.workspaceName,
          profileName: state.profileName,
          profileRole: state.profileRole,
          view: state.view,
          notificationsRead: state.notificationsRead
        })
      );
    } catch {
      // Ignore storage quota/security errors
    }
  }

  function applyIdentityToHeader() {
    brandNameEl.textContent = state.workspaceName;
    document.title = `${state.workspaceName} — ${PAGE_META[state.activeNav]?.title || "My Tasks"}`;
    headerProfileName.textContent = state.profileName;
    headerProfileRole.textContent = state.profileRole;
    headerAvatar.textContent = getInitials(state.profileName);
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  function logActivity(text) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    activityLog.unshift({ time: `Today, ${hh}:${mm}`, text });
    if (activityLog.length > 30) activityLog.pop();
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return "";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    const [year, month, day] = parts;
    const monthLabel = MONTHS[Number(month) - 1] || month;
    return `${day} ${monthLabel} ${year}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitials(name) {
    const parts = String(name).trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "U";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function getProjectTheme(projectName) {
    if (PROJECT_THEMES[projectName]) {
      return PROJECT_THEMES[projectName];
    }
    const palette = ["#2563EB", "#7C3AED", "#0D9488", "#EA580C", "#DB2777"];
    const idx = projectName.length % palette.length;
    return {
      abbr: projectName.slice(0, 2).toUpperCase(),
      bg: palette[idx]
    };
  }

  function getFilteredTasks() {
    const query = state.search.trim().toLowerCase();
    return tasks.filter((task) => {
      if (state.project !== "all" && task.project !== state.project) return false;
      if (state.status !== "all" && task.status !== state.status) return false;
      if (state.priority !== "all" && task.priority !== state.priority) return false;

      if (state.time !== "all") {
        const day = Number(task.dueDate.split("-")[2] || 0);
        if (state.time === "early" && day > 14) return false;
        if (state.time === "late" && day < 15) return false;
      }

      if (query) {
        const haystack = `${task.title} ${task.project} ${task.priority}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function hasActiveFilters() {
    return (
      state.project !== "all" ||
      state.time !== "all" ||
      state.status !== "all" ||
      state.priority !== "all" ||
      state.search.trim() !== ""
    );
  }

  function resetAllFilters() {
    state.project = "all";
    state.time = "all";
    state.status = "all";
    state.priority = "all";
    state.search = "";
    projectFilter.value = "all";
    timeFilter.value = "all";
    statusFilter.value = "all";
    priorityFilter.value = "all";
    globalSearchInput.value = "";
    taskSearchInput.value = "";
    render();
  }

  function syncProjectFilterOptions() {
    const current = state.project;
    const uniqueProjects = Array.from(new Set(tasks.map((t) => t.project))).sort();
    projectFilter.innerHTML =
      `<option value="all">All Project</option>` +
      uniqueProjects
        .map((p) => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`)
        .join("");
    if (uniqueProjects.includes(current)) {
      projectFilter.value = current;
    } else {
      projectFilter.value = "all";
      state.project = "all";
    }
  }

  function updateSidebarBadge() {
    const activeCount = tasks.filter(
      (t) => t.status === "todo" || t.status === "in-progress"
    ).length;
    sidebarTaskBadge.textContent = String(activeCount);
  }

  function renderNotifications() {
    const urgent = tasks.filter((t) => t.status === "overdue" || t.priority === "High");
    notifDot.classList.toggle("is-hidden", state.notificationsRead || urgent.length === 0);

    if (!urgent.length) {
      notificationsList.innerHTML = `<li>You're all caught up — no overdue or high-priority alerts.</li>`;
      return;
    }

    notificationsList.innerHTML = urgent
      .slice(0, 5)
      .map(
        (t) => `
        <li>
          <button type="button" class="link-btn" style="text-align:left;color:var(--text-primary);font-weight:600;" data-action="edit" data-task-id="${escapeHtml(t.id)}">
            ${escapeHtml(t.title)}
          </button>
          <div style="color:var(--text-muted);font-size:11.5px;">
            ${escapeHtml(t.project)} · ${t.status === "overdue" ? "Overdue" : "High priority"} (${escapeHtml(formatDisplayDate(t.dueDate))})
          </div>
        </li>
      `
      )
      .join("");
  }

  function closePopovers() {
    [
      { el: messagesPopover, btn: messagesBtn },
      { el: notificationsPopover, btn: notificationsBtn },
      { el: createMenuPopover, btn: createMenuBtn }
    ].forEach(({ el, btn }) => {
      if (el) el.classList.add("is-hidden");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function togglePopover(popover, trigger) {
    const isOpening = popover.classList.contains("is-hidden");
    closePopovers();
    if (isOpening) {
      popover.classList.remove("is-hidden");
      trigger.setAttribute("aria-expanded", "true");
    }
  }

  function setGroupOpen(group, open) {
    if (!group) return;
    const btn = group.querySelector(".nav-group-toggle");
    const subnav = group.querySelector(".subnav-list");
    group.classList.toggle("is-open", open);
    if (btn) btn.setAttribute("aria-expanded", String(open));
    if (subnav) subnav.classList.toggle("is-hidden", !open);
  }

  function setActiveSubnav(linkEl) {
    document.querySelectorAll(".subnav-item").forEach((el) => {
      el.classList.remove("is-active");
      el.removeAttribute("aria-current");
    });
    if (linkEl) {
      linkEl.classList.add("is-active");
      linkEl.setAttribute("aria-current", "page");
      const group = linkEl.closest(".nav-group");
      setGroupOpen(group, true);
    }
  }

  function closeMobileDrawer() {
    appShell.classList.remove("is-mobile-open");
    mobileBackdrop.classList.add("is-hidden");
  }

  function navigateTo(navKey, options = {}) {
    state.activeNav = navKey;
    if (options.calendarMode) state.calendarMode = options.calendarMode;
    if (options.analyticsFocus) state.analyticsFocus = options.analyticsFocus;

    if (navKey === "my-tasks") {
      if (options.projectFilter !== undefined) {
        state.project = options.projectFilter;
      }
      if (options.statusFilter !== undefined) {
        state.status = options.statusFilter;
        statusFilter.value = state.status;
      }
    }

    if (options.linkEl) {
      setActiveSubnav(options.linkEl);
    } else {
      const fallback = document.querySelector(`.subnav-item[data-nav="${navKey}"]`);
      setActiveSubnav(fallback);
    }

    closePopovers();
    closeMobileDrawer();
    render();
  }

  function sortColumnTasks(statusId, by) {
    const inCol = tasks.filter((t) => t.status === statusId);
    const others = tasks.filter((t) => t.status !== statusId);
    inCol.sort((a, b) => {
      if (by === "priority") {
        return (PRIORITY_RANK[b.priority] || 0) - (PRIORITY_RANK[a.priority] || 0);
      }
      return a.dueDate.localeCompare(b.dueDate);
    });
    tasks = [...inCol, ...others];
    persistState();
    const colLabel = COLUMNS.find((c) => c.id === statusId)?.label || statusId;
    showToast(`Sorted ${colLabel} by ${by === "priority" ? "priority" : "due date"}`);
    render();
  }

  function renderBoard(filteredTasks) {
    const visibleColumns =
      state.status === "all"
        ? COLUMNS
        : COLUMNS.filter((c) => c.id === state.status);

    kanbanBoard.style.gridTemplateColumns =
      visibleColumns.length === 1 ? "minmax(260px, 380px)" : "";

    kanbanBoard.innerHTML = visibleColumns
      .map((col) => {
        const colTasks = filteredTasks.filter((t) => t.status === col.id);
        const cardsHtml = colTasks.length
          ? colTasks.map((task) => renderTaskCard(task)).join("")
          : `<div class="empty-column">No tasks in ${escapeHtml(col.label)}</div>`;
        const isColMenuOpen = state.openColMenuStatus === col.id;

        return `
          <section class="kanban-column" data-status="${col.id}" aria-label="${escapeHtml(col.label)} column">
            <div class="column-header">
              <div class="column-title-group">
                <span class="drag-grip" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="9" cy="5" r="1.6" />
                    <circle cx="15" cy="5" r="1.6" />
                    <circle cx="9" cy="12" r="1.6" />
                    <circle cx="15" cy="12" r="1.6" />
                    <circle cx="9" cy="19" r="1.6" />
                    <circle cx="15" cy="19" r="1.6" />
                  </svg>
                </span>
                <span class="status-pill ${col.badgeClass}">${escapeHtml(col.label)}</span>
                <span class="count-pill">${colTasks.length}</span>
              </div>
              <div class="column-actions">
                <button
                  type="button"
                  class="icon-btn col-menu-btn"
                  data-col-menu="${col.id}"
                  title="Column options"
                  aria-label="${escapeHtml(col.label)} options"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="5" cy="12" r="1.7" />
                    <circle cx="12" cy="12" r="1.7" />
                    <circle cx="19" cy="12" r="1.7" />
                  </svg>
                </button>
                <button
                  type="button"
                  class="icon-btn add-col-task-btn"
                  data-add-status="${col.id}"
                  title="Add task to ${escapeHtml(col.label)}"
                  aria-label="Add task to ${escapeHtml(col.label)}"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </button>
                ${
                  isColMenuOpen
                    ? `
                  <div class="column-dropdown" role="menu">
                    <button type="button" data-col-sort="date" data-col-status="${col.id}">Sort by Due Date</button>
                    <button type="button" data-col-sort="priority" data-col-status="${col.id}">Sort by Priority</button>
                    <button type="button" data-add-status="${col.id}">+ Add Task Here</button>
                  </div>
                `
                    : ""
                }
              </div>
            </div>
            <div class="column-cards" data-drop-status="${col.id}">
              ${cardsHtml}
            </div>
          </section>
        `;
      })
      .join("");
  }

  function renderTaskCard(task) {
    const theme = getProjectTheme(task.project);
    const priorityClass = `priority-${task.priority.toLowerCase()}`;
    const isMenuOpen = state.openMenuTaskId === task.id;

    return `
      <article
        class="task-card"
        draggable="true"
        data-task-id="${escapeHtml(task.id)}"
      >
        <div class="card-top">
          <div class="project-badge">
            <span class="project-icon" style="background:${theme.bg}">${escapeHtml(theme.abbr)}</span>
            <span class="project-name">${escapeHtml(task.project)}</span>
          </div>
          <button
            type="button"
            class="card-menu-btn"
            data-menu-task="${escapeHtml(task.id)}"
            aria-label="Task options"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="5" cy="12" r="1.6" />
              <circle cx="12" cy="12" r="1.6" />
              <circle cx="19" cy="12" r="1.6" />
            </svg>
          </button>
        </div>

        <h3 class="card-title">${escapeHtml(task.title)}</h3>

        <div class="card-footer">
          <time class="due-date" datetime="${escapeHtml(task.dueDate)}">${escapeHtml(formatDisplayDate(task.dueDate))}</time>
          <span class="priority-pill ${priorityClass}">${escapeHtml(task.priority)}</span>
        </div>

        ${
          isMenuOpen
            ? `
          <div class="card-dropdown" role="menu">
            <button type="button" data-action="edit" data-task-id="${escapeHtml(task.id)}">Edit task</button>
            <button type="button" class="is-danger" data-action="delete" data-task-id="${escapeHtml(task.id)}">Delete task</button>
          </div>
        `
            : ""
        }
      </article>
    `;
  }

  function renderListView(filteredTasks) {
    if (!filteredTasks.length) {
      listViewBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center;color:var(--text-light);padding:28px;">
            No tasks match your filters.
          </td>
        </tr>
      `;
      return;
    }

    listViewBody.innerHTML = filteredTasks
      .map((task) => {
        const col = COLUMNS.find((c) => c.id === task.status) || COLUMNS[0];
        const theme = getProjectTheme(task.project);
        const priorityClass = `priority-${task.priority.toLowerCase()}`;
        return `
          <tr>
            <td><strong>${escapeHtml(task.title)}</strong></td>
            <td>
              <span class="project-badge">
                <span class="project-icon" style="background:${theme.bg}">${escapeHtml(theme.abbr)}</span>
                <span>${escapeHtml(task.project)}</span>
              </span>
            </td>
            <td><span class="status-pill ${col.badgeClass}">${escapeHtml(col.label)}</span></td>
            <td>${escapeHtml(formatDisplayDate(task.dueDate))}</td>
            <td><span class="priority-pill ${priorityClass}">${escapeHtml(task.priority)}</span></td>
            <td class="col-actions">
              <button type="button" class="table-action-btn" data-action="edit" data-task-id="${escapeHtml(task.id)}">Edit</button>
              <button type="button" class="table-action-btn is-danger" data-action="delete" data-task-id="${escapeHtml(task.id)}">Delete</button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderOverviewSection() {
    const total = tasks.length;
    const inProgress = tasks.filter((t) => t.status === "in-progress").length;
    const completed = tasks.filter((t) => t.status === "completed").length;
    const overdue = tasks.filter((t) => t.status === "overdue").length;
    const rate = total ? Math.round((completed / total) * 100) : 0;

    const upcoming = tasks
      .filter((t) => t.status !== "completed")
      .slice()
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 5);

    sectionView.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Total Tasks</div>
          <div class="kpi-value">${total}</div>
          <div class="kpi-sub">Across ${new Set(tasks.map((t) => t.project)).size} active projects</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">In Progress</div>
          <div class="kpi-value">${inProgress}</div>
          <div class="kpi-sub">Currently being worked on</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Completed</div>
          <div class="kpi-value">${completed}</div>
          <div class="kpi-sub">${rate}% completion rate</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Overdue</div>
          <div class="kpi-value">${overdue}</div>
          <div class="kpi-sub">Needs immediate attention</div>
        </div>
      </div>

      <div class="two-col-grid">
        <div class="panel-card">
          <div class="panel-header">
            <h2 class="panel-title">Upcoming Open Tasks</h2>
            <button type="button" class="link-btn" data-jump-nav="my-tasks">Open Board →</button>
          </div>
          <ul class="compact-list">
            ${upcoming
              .map((task) => {
                const col = COLUMNS.find((c) => c.id === task.status) || COLUMNS[0];
                return `
                  <li class="compact-item">
                    <div class="compact-item-main">
                      <span class="compact-item-title">${escapeHtml(task.title)}</span>
                      <span class="compact-item-meta">${escapeHtml(task.project)} • Due ${escapeHtml(formatDisplayDate(task.dueDate))}</span>
                    </div>
                    <span class="status-pill ${col.badgeClass}">${escapeHtml(col.label)}</span>
                  </li>
                `;
              })
              .join("")}
          </ul>
        </div>

        <div class="panel-card">
          <div class="panel-header">
            <h2 class="panel-title">Recent Activity</h2>
            <button type="button" class="link-btn" data-jump-nav="activity">View All →</button>
          </div>
          <ul class="compact-list">
            ${activityLog
              .slice(0, 5)
              .map(
                (entry) => `
                <li class="compact-item">
                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                    <span class="activity-dot" aria-hidden="true"></span>
                    <div class="compact-item-main">
                      <span class="compact-item-title">${escapeHtml(entry.text)}</span>
                      <span class="compact-item-meta">${escapeHtml(entry.time)}</span>
                    </div>
                  </div>
                </li>
              `
              )
              .join("")}
          </ul>
        </div>
      </div>
    `;
  }

  function renderActivitySection() {
    sectionView.innerHTML = `
      <div class="panel-card">
        <div class="panel-header">
          <h2 class="panel-title">Workspace Activity Timeline</h2>
          <span class="compact-item-meta">${activityLog.length} recorded events</span>
        </div>
        <ul class="compact-list">
          ${activityLog
            .map(
              (entry) => `
              <li class="compact-item">
                <div style="display:flex;align-items:center;gap:10px;">
                  <span class="activity-dot" aria-hidden="true"></span>
                  <div class="compact-item-main">
                    <span class="compact-item-title">${escapeHtml(entry.text)}</span>
                    <span class="compact-item-meta">${escapeHtml(entry.time)}</span>
                  </div>
                </div>
              </li>
            `
            )
            .join("")}
        </ul>
      </div>
    `;
  }

  function renderProjectsSection() {
    const query = state.search.trim().toLowerCase();
    const projectNames = Array.from(new Set(tasks.map((t) => t.project)))
      .filter((name) => !query || name.toLowerCase().includes(query))
      .sort();

    if (!projectNames.length) {
      sectionView.innerHTML = `<div class="panel-card"><p class="compact-item-meta">No projects match "${escapeHtml(state.search)}".</p></div>`;
      return;
    }

    sectionView.innerHTML = `
      <div class="cards-grid">
        ${projectNames
          .map((name) => {
            const pTasks = tasks.filter((t) => t.project === name);
            const done = pTasks.filter((t) => t.status === "completed").length;
            const pct = pTasks.length ? Math.round((done / pTasks.length) * 100) : 0;
            const theme = getProjectTheme(name);
            return `
              <div class="panel-card">
                <div class="panel-header" style="margin-bottom:8px;">
                  <div class="project-badge">
                    <span class="project-icon" style="background:${theme.bg}">${escapeHtml(theme.abbr)}</span>
                    <span class="panel-title">${escapeHtml(name)}</span>
                  </div>
                  <span class="count-pill">${pTasks.length}</span>
                </div>
                <div class="compact-item-meta">${done} of ${pTasks.length} tasks completed (${pct}%)</div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${pct}%"></div>
                </div>
                <button type="button" class="link-btn" data-open-project="${escapeHtml(name)}">
                  Filter Board by Project →
                </button>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderCalendarSection() {
    if (state.calendarMode === "upcoming") {
      const sorted = tasks.slice().sort((a, b) => a.dueDate.localeCompare(b.dueDate));
      sectionView.innerHTML = `
        <div class="panel-card">
          <div class="panel-header">
            <h2 class="panel-title">Upcoming Deadlines (January 2026)</h2>
            <button type="button" class="link-btn" data-calendar-switch="month">Switch to Month Grid</button>
          </div>
          <ul class="compact-list">
            ${sorted
              .map((task) => {
                const col = COLUMNS.find((c) => c.id === task.status) || COLUMNS[0];
                return `
                  <li class="compact-item">
                    <div class="compact-item-main">
                      <span class="compact-item-title">${escapeHtml(task.title)}</span>
                      <span class="compact-item-meta">${escapeHtml(task.project)} • ${escapeHtml(formatDisplayDate(task.dueDate))}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span class="status-pill ${col.badgeClass}">${escapeHtml(col.label)}</span>
                      <button type="button" class="table-action-btn" data-action="edit" data-task-id="${escapeHtml(task.id)}">Edit</button>
                    </div>
                  </li>
                `;
              })
              .join("")}
          </ul>
        </div>
      `;
      return;
    }

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const startOffset = 4; // Jan 1, 2026 = Thursday
    const daysInJan = 31;
    const cells = [];

    for (let i = 0; i < startOffset; i += 1) {
      cells.push(`<div class="calendar-day is-empty"></div>`);
    }

    for (let day = 1; day <= daysInJan; day += 1) {
      const iso = `2026-01-${String(day).padStart(2, "0")}`;
      const dayTasks = tasks.filter((t) => t.dueDate === iso);
      cells.push(`
        <div class="calendar-day">
          <span class="calendar-day-num">${day}</span>
          ${dayTasks
            .map(
              (t) =>
                `<button type="button" class="calendar-event" data-action="edit" data-task-id="${escapeHtml(t.id)}" title="${escapeHtml(t.project)}: ${escapeHtml(t.title)}">${escapeHtml(t.title)}</button>`
            )
            .join("")}
        </div>
      `);
    }

    sectionView.innerHTML = `
      <div class="panel-card" style="padding:16px;">
        <div class="panel-header">
          <h2 class="panel-title">January 2026 Schedule</h2>
          <button type="button" class="link-btn" data-calendar-switch="upcoming">View Deadline List →</button>
        </div>
        <div class="calendar-grid">
          ${weekdays.map((d) => `<div class="calendar-weekday">${d}</div>`).join("")}
          ${cells.join("")}
        </div>
      </div>
    `;
  }

  function renderAnalyticsSection() {
    const total = tasks.length || 1;
    const statusRows = COLUMNS.map((col) => {
      const count = tasks.filter((t) => t.status === col.id).length;
      const pct = Math.round((count / total) * 100);
      return {
        label: col.label,
        count,
        pct,
        color:
          col.id === "completed"
            ? "#0ea572"
            : col.id === "overdue"
            ? "#e11d48"
            : col.id === "in-progress"
            ? "#1d64f2"
            : "#111827"
      };
    });

    const priorities = [
      { label: "High Priority", key: "High", color: "#dc2626" },
      { label: "Medium Priority", key: "Medium", color: "#d97706" },
      { label: "Low Priority", key: "Low", color: "#2563eb" }
    ].map((p) => {
      const count = tasks.filter((t) => t.priority === p.key).length;
      return { ...p, count, pct: Math.round((count / total) * 100) };
    });

    sectionView.innerHTML = `
      <div class="two-col-grid">
        <div class="panel-card">
          <div class="panel-header">
            <h2 class="panel-title">Tasks by Status</h2>
            <span class="compact-item-meta">${tasks.length} total</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            ${statusRows
              .map(
                (r) => `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:500;">
                  <span>${escapeHtml(r.label)}</span>
                  <span>${r.count} (${r.pct}%)</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${r.pct}%;background:${r.color};"></div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="panel-card">
          <div class="panel-header">
            <h2 class="panel-title">Priority Breakdown</h2>
            <span class="compact-item-meta">${state.analyticsFocus === "priority" ? "Focused" : "All tasks"}</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            ${priorities
              .map(
                (r) => `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:500;">
                  <span>${escapeHtml(r.label)}</span>
                  <span>${r.count} (${r.pct}%)</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${r.pct}%;background:${r.color};"></div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderTeamSection() {
    const query = state.search.trim().toLowerCase();
    const list = teamMembers.filter(
      (m) =>
        !query ||
        m.name.toLowerCase().includes(query) ||
        m.role.toLowerCase().includes(query) ||
        m.focus.toLowerCase().includes(query)
    );

    sectionView.innerHTML = `
      <div class="cards-grid">
        ${list
          .map(
            (m, i) => `
          <div class="panel-card">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
              <span class="avatar">${escapeHtml(getInitials(i === 0 ? state.profileName : m.name))}</span>
              <div>
                <div class="compact-item-title">${escapeHtml(i === 0 ? state.profileName : m.name)}</div>
                <div class="compact-item-meta">${escapeHtml(i === 0 ? state.profileRole : m.role)}</div>
              </div>
            </div>
            <div class="compact-item-meta" style="margin-bottom:10px;">Focus: ${escapeHtml(m.focus)}</div>
            <span class="priority-pill priority-low">${escapeHtml(m.status)}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderFilesSection() {
    const query = state.search.trim().toLowerCase();
    const list = projectFiles.filter(
      (f) =>
        !query ||
        f.name.toLowerCase().includes(query) ||
        f.project.toLowerCase().includes(query)
    );

    sectionView.innerHTML = `
      <div class="list-table-wrap">
        <table class="task-table">
          <thead>
            <tr>
              <th>File Name</th>
              <th>Project</th>
              <th>Size</th>
              <th>Updated</th>
              <th class="col-actions">Board</th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map((f) => {
                const theme = getProjectTheme(f.project);
                return `
                  <tr>
                    <td><strong>${escapeHtml(f.name)}</strong></td>
                    <td>
                      <span class="project-badge">
                        <span class="project-icon" style="background:${theme.bg}">${escapeHtml(theme.abbr)}</span>
                        <span>${escapeHtml(f.project)}</span>
                      </span>
                    </td>
                    <td>${escapeHtml(f.size)}</td>
                    <td>${escapeHtml(f.updated)}</td>
                    <td class="col-actions">
                      <button type="button" class="table-action-btn" data-open-project="${escapeHtml(f.project)}">View Tasks</button>
                    </td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderIntegrationsSection() {
    sectionView.innerHTML = `
      <div class="cards-grid">
        ${integrations
          .map(
            (app) => `
          <div class="panel-card">
            <div class="panel-header" style="margin-bottom:8px;">
              <h2 class="panel-title">${escapeHtml(app.name)}</h2>
              <label class="switch" aria-label="Toggle ${escapeHtml(app.name)}">
                <input type="checkbox" data-toggle-integration="${escapeHtml(app.id)}" ${app.connected ? "checked" : ""} />
                <span class="slider"></span>
              </label>
            </div>
            <p class="compact-item-meta" style="margin:0 0 12px;line-height:1.45;">${escapeHtml(app.desc)}</p>
            <span class="priority-pill ${app.connected ? "priority-low" : "priority-medium"}">
              ${app.connected ? "Connected" : "Disconnected"}
            </span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderSettingsSection() {
    sectionView.innerHTML = `
      <div class="panel-card">
        <div class="panel-header">
          <h2 class="panel-title">Workspace &amp; Profile Settings</h2>
        </div>
        ${
          state.settingsSavedBanner
            ? `<div class="toast-banner" style="margin-bottom:14px;">Settings updated successfully.</div>`
            : ""
        }
        <form id="settingsForm" class="settings-form">
          <label class="field">
            <span>Workspace Name</span>
            <input type="text" id="settingsWorkspaceInput" value="${escapeHtml(state.workspaceName)}" required />
          </label>
          <div class="field-row">
            <label class="field">
              <span>Display Name</span>
              <input type="text" id="settingsProfileNameInput" value="${escapeHtml(state.profileName)}" required />
            </label>
            <label class="field">
              <span>Role</span>
              <input type="text" id="settingsProfileRoleInput" value="${escapeHtml(state.profileRole)}" required />
            </label>
          </div>
          <label class="field">
            <span>Default Task View</span>
            <select id="settingsDefaultViewInput">
              <option value="board" ${state.view === "board" ? "selected" : ""}>Kanban Board</option>
              <option value="list" ${state.view === "list" ? "selected" : ""}>List Table</option>
            </select>
          </label>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="submit" class="btn-primary">Save Settings</button>
            <button type="button" class="btn-secondary" id="resetDemoBtn">Reset Demo Tasks</button>
          </div>
        </form>
      </div>
    `;
  }

  function render() {
    applyIdentityToHeader();
    syncProjectFilterOptions();
    updateSidebarBadge();
    renderNotifications();

    const meta = PAGE_META[state.activeNav] || PAGE_META["my-tasks"];
    pageTitle.textContent = meta.title;

    const isTaskView = state.activeNav === "my-tasks";
    if (isTaskView) {
      const activeCount = tasks.filter((t) => t.status === "todo" || t.status === "in-progress").length;
      const overdueCount = tasks.filter((t) => t.status === "overdue").length;
      const completedCount = tasks.filter((t) => t.status === "completed").length;
      const pct = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;
      pageSubtitle.textContent = `${activeCount} active · ${overdueCount} overdue · ${pct}% sprint completed`;
    } else {
      pageSubtitle.textContent = meta.subtitle;
    }

    clearFiltersBtn.classList.toggle("is-hidden", !hasActiveFilters());
    taskToolbar.classList.toggle("is-hidden", !isTaskView);
    sectionView.classList.toggle("is-hidden", isTaskView);

    if (isTaskView) {
      const isBoard = state.view === "board";
      boardViewBtn.classList.toggle("is-active", isBoard);
      boardViewBtn.setAttribute("aria-pressed", String(isBoard));
      listViewBtn.classList.toggle("is-active", !isBoard);
      listViewBtn.setAttribute("aria-pressed", String(!isBoard));
      kanbanBoard.classList.toggle("is-hidden", !isBoard);
      listView.classList.toggle("is-hidden", isBoard);

      const filtered = getFilteredTasks();
      renderBoard(filtered);
      renderListView(filtered);
      return;
    }

    kanbanBoard.classList.add("is-hidden");
    listView.classList.add("is-hidden");

    switch (state.activeNav) {
      case "overview":
        renderOverviewSection();
        break;
      case "activity":
        renderActivitySection();
        break;
      case "projects":
        renderProjectsSection();
        break;
      case "calendar":
        renderCalendarSection();
        break;
      case "analytics":
        renderAnalyticsSection();
        break;
      case "team":
        renderTeamSection();
        break;
      case "files":
        renderFilesSection();
        break;
      case "integrations":
        renderIntegrationsSection();
        break;
      case "settings":
        renderSettingsSection();
        break;
      default:
        renderOverviewSection();
    }
  }

  function setView(viewName) {
    state.view = viewName;
    persistState();
    if (state.activeNav === "my-tasks") {
      render();
    }
  }

  function openTaskModal({ mode = "create", status = "todo", task = null } = {}) {
    closePopovers();
    if (mode === "edit" && task) {
      modalTitle.textContent = "Edit Task";
      taskIdInput.value = task.id;
      taskTitleInput.value = task.title;
      taskProjectInput.value = task.project;
      taskDateInput.value = task.dueDate;
      taskStatusInput.value = task.status;
      taskPriorityInput.value = task.priority;
    } else {
      modalTitle.textContent = "Create New Task";
      taskIdInput.value = "";
      taskForm.reset();
      taskDateInput.value = "2026-01-20";
      taskStatusInput.value = status;
      taskPriorityInput.value = "Medium";
    }
    taskModal.classList.remove("is-hidden");
    taskTitleInput.focus();
  }

  function closeTaskModal() {
    taskModal.classList.add("is-hidden");
  }

  // Initialize Sidebar Tooltips for Collapsed State
  document.querySelectorAll(".nav-group-toggle").forEach((btn) => {
    const label = btn.querySelector(".nav-label");
    if (label) btn.title = label.textContent.trim();

    btn.addEventListener("click", () => {
      const group = btn.closest(".nav-group");
      if (appShell.classList.contains("is-collapsed")) {
        appShell.classList.remove("is-collapsed");
        sidebarToggle.setAttribute("aria-expanded", "true");
        setGroupOpen(group, true);
        return;
      }
      const willOpen = !group.classList.contains("is-open");
      setGroupOpen(group, willOpen);
    });
  });

  sidebarToggle.addEventListener("click", () => {
    const collapsed = appShell.classList.toggle("is-collapsed");
    sidebarToggle.setAttribute("aria-expanded", String(!collapsed));
  });

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = appShell.classList.toggle("is-mobile-open");
    mobileBackdrop.classList.toggle("is-hidden", !isOpen);
  });

  mobileBackdrop.addEventListener("click", closeMobileDrawer);

  brandHomeLink.addEventListener("click", (e) => {
    e.preventDefault();
    resetAllFilters();
    const myTasksLink = document.querySelector('.subnav-item[data-nav="my-tasks"][href="#my-tasks"]');
    navigateTo("my-tasks", { projectFilter: "all", statusFilter: "all", linkEl: myTasksLink });
  });

  profileBtn.addEventListener("click", () => {
    const settingsLink = document.querySelector('.subnav-item[data-nav="settings"]');
    navigateTo("settings", { linkEl: settingsLink });
  });

  messagesBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePopover(messagesPopover, messagesBtn);
  });

  notificationsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePopover(notificationsPopover, notificationsBtn);
  });

  markAllReadBtn.addEventListener("click", () => {
    state.notificationsRead = true;
    persistState();
    renderNotifications();
    showToast("All notifications marked as read");
  });

  createMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePopover(createMenuPopover, createMenuBtn);
  });

  document.querySelectorAll(".subnav-item").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetNav = link.dataset.nav || "my-tasks";
      navigateTo(targetNav, {
        linkEl: link,
        projectFilter: link.dataset.projectFilter,
        statusFilter: link.dataset.statusFilter,
        calendarMode: link.dataset.calendarMode,
        analyticsFocus: link.dataset.analyticsFocus
      });
    });
  });

  // View Switcher & Filters
  boardViewBtn.addEventListener("click", () => setView("board"));
  listViewBtn.addEventListener("click", () => setView("list"));

  projectFilter.addEventListener("change", (e) => {
    state.project = e.target.value;
    render();
  });

  timeFilter.addEventListener("change", (e) => {
    state.time = e.target.value;
    render();
  });

  statusFilter.addEventListener("change", (e) => {
    state.status = e.target.value;
    render();
  });

  priorityFilter.addEventListener("change", (e) => {
    state.priority = e.target.value;
    render();
  });

  clearFiltersBtn.addEventListener("click", () => {
    resetAllFilters();
    showToast("Cleared active filters");
  });

  function handleSearchInput(value, source) {
    state.search = value;
    if (source !== globalSearchInput) globalSearchInput.value = value;
    if (source !== taskSearchInput) taskSearchInput.value = value;
    render();
  }

  globalSearchInput.addEventListener("input", (e) =>
    handleSearchInput(e.target.value, globalSearchInput)
  );
  taskSearchInput.addEventListener("input", (e) =>
    handleSearchInput(e.target.value, taskSearchInput)
  );

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f") {
      e.preventDefault();
      globalSearchInput.focus();
    } else if (e.key === "Escape") {
      closeTaskModal();
      closePopovers();
      if (state.openMenuTaskId || state.openColMenuStatus) {
        state.openMenuTaskId = null;
        state.openColMenuStatus = null;
        render();
      }
      closeMobileDrawer();
    }
  });

  createTaskBtn.addEventListener("click", () => {
    openTaskModal({ mode: "create", status: "todo" });
  });

  closeModalBtn.addEventListener("click", closeTaskModal);
  cancelModalBtn.addEventListener("click", closeTaskModal);
  taskModal.addEventListener("click", (e) => {
    if (e.target === taskModal) closeTaskModal();
  });

  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = taskIdInput.value.trim();
    const payload = {
      title: taskTitleInput.value.trim(),
      project: taskProjectInput.value.trim(),
      dueDate: taskDateInput.value,
      status: taskStatusInput.value,
      priority: taskPriorityInput.value
    };
    if (!payload.title || !payload.project) return;

    if (id) {
      tasks = tasks.map((t) => (t.id === id ? { ...t, ...payload } : t));
      logActivity(`Updated "${payload.title}" (${payload.project}).`);
      showToast("Task updated");
    } else {
      tasks.unshift({
        id: `t${Date.now()}`,
        ...payload
      });
      state.notificationsRead = false;
      logActivity(`Created "${payload.title}" in ${payload.project}.`);
      showToast("Task added");
    }
    persistState();
    closeTaskModal();
    render();
  });

  // Delegated Actions across Header Popovers, Board, List & Section Views
  document.addEventListener("click", (e) => {
    const quickStatus = e.target.closest("[data-quick-status]");
    if (quickStatus) {
      openTaskModal({ mode: "create", status: quickStatus.dataset.quickStatus });
      return;
    }

    const quickAction = e.target.closest("[data-quick-action]");
    if (quickAction && quickAction.dataset.quickAction === "clear-filters") {
      closePopovers();
      resetAllFilters();
      showToast("Filters reset");
      return;
    }

    if (!e.target.closest(".popover-anchor")) {
      closePopovers();
    }

    const jumpBtn = e.target.closest("[data-jump-nav]");
    if (jumpBtn) {
      navigateTo(jumpBtn.dataset.jumpNav);
      return;
    }

    const openProjectBtn = e.target.closest("[data-open-project]");
    if (openProjectBtn) {
      const project = openProjectBtn.dataset.openProject;
      const myTasksLink = document.querySelector('.subnav-item[data-nav="my-tasks"][href="#my-tasks"]');
      navigateTo("my-tasks", { projectFilter: project, statusFilter: "all", linkEl: myTasksLink });
      return;
    }

    const calSwitchBtn = e.target.closest("[data-calendar-switch]");
    if (calSwitchBtn) {
      state.calendarMode = calSwitchBtn.dataset.calendarSwitch;
      render();
      return;
    }

    const resetBtn = e.target.closest("#resetDemoBtn");
    if (resetBtn) {
      tasks = INITIAL_TASKS.map((t) => ({ ...t }));
      integrations = DEFAULT_INTEGRATIONS.map((i) => ({ ...i }));
      state.notificationsRead = false;
      persistState();
      logActivity("Reset tasks back to initial sample data.");
      state.settingsSavedBanner = true;
      showToast("Sample tasks restored");
      render();
      return;
    }

    const colMenuBtn = e.target.closest(".col-menu-btn");
    if (colMenuBtn) {
      const colStatus = colMenuBtn.dataset.colMenu;
      state.openMenuTaskId = null;
      state.openColMenuStatus = state.openColMenuStatus === colStatus ? null : colStatus;
      render();
      return;
    }

    const colSortBtn = e.target.closest("[data-col-sort]");
    if (colSortBtn) {
      state.openColMenuStatus = null;
      sortColumnTasks(colSortBtn.dataset.colStatus, colSortBtn.dataset.colSort);
      return;
    }

    const addColBtn = e.target.closest("[data-add-status]");
    if (addColBtn) {
      state.openColMenuStatus = null;
      openTaskModal({ mode: "create", status: addColBtn.dataset.addStatus });
      return;
    }

    const menuBtn = e.target.closest(".card-menu-btn");
    if (menuBtn) {
      const taskId = menuBtn.dataset.menuTask;
      state.openColMenuStatus = null;
      state.openMenuTaskId = state.openMenuTaskId === taskId ? null : taskId;
      render();
      return;
    }

    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      const action = actionBtn.dataset.action;
      const taskId = actionBtn.dataset.taskId;
      state.openMenuTaskId = null;
      closePopovers();
      if (action === "edit") {
        const target = tasks.find((t) => t.id === taskId);
        if (target) openTaskModal({ mode: "edit", task: target });
      } else if (action === "delete") {
        const target = tasks.find((t) => t.id === taskId);
        tasks = tasks.filter((t) => t.id !== taskId);
        persistState();
        if (target) logActivity(`Deleted "${target.title}" from ${target.project}.`);
        showToast("Task deleted");
        render();
      }
      return;
    }

    if (
      (state.openMenuTaskId && !e.target.closest(".card-dropdown")) ||
      (state.openColMenuStatus && !e.target.closest(".column-dropdown"))
    ) {
      state.openMenuTaskId = null;
      state.openColMenuStatus = null;
      render();
    }
  });

  document.addEventListener("change", (e) => {
    const toggle = e.target.closest("[data-toggle-integration]");
    if (toggle) {
      const item = integrations.find((i) => i.id === toggle.dataset.toggleIntegration);
      if (item) {
        item.connected = toggle.checked;
        persistState();
        logActivity(`${item.connected ? "Connected" : "Disconnected"} ${item.name} integration.`);
        showToast(`${item.name} ${item.connected ? "connected" : "disconnected"}`);
        render();
      }
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target && e.target.id === "settingsForm") {
      e.preventDefault();
      const ws = document.getElementById("settingsWorkspaceInput").value.trim();
      const pName = document.getElementById("settingsProfileNameInput").value.trim();
      const pRole = document.getElementById("settingsProfileRoleInput").value.trim();
      const defaultView = document.getElementById("settingsDefaultViewInput").value;

      if (ws) state.workspaceName = ws;
      if (pName) state.profileName = pName;
      if (pRole) state.profileRole = pRole;
      state.view = defaultView;
      state.settingsSavedBanner = true;
      persistState();
      logActivity("Updated workspace and profile settings.");
      showToast("Settings saved");
      render();
    }
  });

  // Drag & Drop across Kanban columns
  kanbanBoard.addEventListener("dragstart", (e) => {
    const card = e.target.closest(".task-card");
    if (!card) return;
    state.draggedTaskId = card.dataset.taskId;
    card.classList.add("is-dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", state.draggedTaskId);
  });

  kanbanBoard.addEventListener("dragend", (e) => {
    const card = e.target.closest(".task-card");
    if (card) card.classList.remove("is-dragging");
    state.draggedTaskId = null;
    document.querySelectorAll(".kanban-column.is-drag-over").forEach((col) => {
      col.classList.remove("is-drag-over");
    });
  });

  kanbanBoard.addEventListener("dragover", (e) => {
    const col = e.target.closest(".kanban-column");
    if (!col) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    col.classList.add("is-drag-over");
  });

  kanbanBoard.addEventListener("dragleave", (e) => {
    const col = e.target.closest(".kanban-column");
    if (!col) return;
    if (!col.contains(e.relatedTarget)) {
      col.classList.remove("is-drag-over");
    }
  });

  kanbanBoard.addEventListener("drop", (e) => {
    const col = e.target.closest(".kanban-column");
    if (!col) return;
    e.preventDefault();
    col.classList.remove("is-drag-over");
    const newStatus = col.dataset.status;
    const taskId = state.draggedTaskId || e.dataTransfer.getData("text/plain");
    if (!taskId || !newStatus) return;

    const movedTask = tasks.find((t) => t.id === taskId);
    if (movedTask && movedTask.status !== newStatus) {
      const colInfo = COLUMNS.find((c) => c.id === newStatus);
      tasks = tasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t));
      persistState();
      logActivity(`Moved "${movedTask.title}" to ${colInfo ? colInfo.label : newStatus}.`);
      showToast(`Moved to ${colInfo ? colInfo.label : newStatus}`);
    }
    render();
  });

  // Initial load & render
  loadPersistedState();
  render();
})();
