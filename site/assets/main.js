(function () {
  const root = document.documentElement;
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const lightIcon = document.querySelector("[data-theme-icon-light]");
  const darkIcon = document.querySelector("[data-theme-icon-dark]");
  const logos = document.querySelectorAll("[data-theme-logo]");
  const footerLogo = document.querySelector("[data-footer-logo]");

  function setTheme(theme) {
    const isLight = theme === "light";
    root.classList.toggle("light-mode", isLight);
    root.classList.toggle("dark-mode", !isLight);
    localStorage.setItem("forklore-theme", isLight ? "light" : "dark");
    logos.forEach((logo) => {
      logo.setAttribute("src", isLight ? "/logo/logo_dark.svg" : "/logo/logo_light.svg");
    });
    footerLogo?.setAttribute(
      "src",
      isLight ? "/logo/unitedbyfoss_light.svg" : "/logo/unitedbyfoss_dark.svg",
    );
    if (themeToggle) {
      if (lightIcon) lightIcon.hidden = isLight;
      if (darkIcon) darkIcon.hidden = !isLight;
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to Dark Mode" : "Switch to Light Mode",
      );
    }
  }

  setTheme(localStorage.getItem("forklore-theme") || "dark");
  themeToggle?.addEventListener("click", () => {
    setTheme(root.classList.contains("light-mode") ? "dark" : "light");
  });

  const hamburger = document.querySelector("[data-hamburger]");
  const siteNav = document.getElementById("site-nav");
  const navOverlay = document.getElementById("nav-overlay");

  function toggleNav(forceClose) {
    const open = forceClose ? false : !siteNav.classList.contains("open");
    siteNav.classList.toggle("open", open);
    navOverlay?.classList.toggle("open", open);
    hamburger?.setAttribute("aria-expanded", open ? "true" : "false");
  }

  hamburger?.addEventListener("click", () => toggleNav());
  navOverlay?.addEventListener("click", () => toggleNav(true));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && siteNav?.classList.contains("open")) toggleNav(true);
  });

  // ==========================================================================
  // Lists (maintainer directory, Planet Forklore)
  //
  // Every card is rendered server-side and carries a lowercased data-search
  // haystack. Filtering just hides non-matching cards, pagination caps how many
  // show behind a "Show more" button, and (for Planet) a tag toggles an exact
  // match. No index fetch, no client-side card rendering.
  // ==========================================================================

  // Themed replacement for the native sort <select>. The hidden <select> stays
  // the source of truth so list filtering/sorting needs no changes, and it also
  // acts as the no-JS fallback. Native mobile picker sheets cannot be styled,
  // so the open menu is an accessible ARIA listbox instead.
  function setupSortDropdown(select) {
    const wrapper = select.closest("[data-sort-dropdown]");
    if (!wrapper) return;

    const options = [...select.options].map((option) => ({
      value: option.value,
      label: option.textContent.trim(),
    }));
    const label = select.getAttribute("aria-label") || "Sort";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "sort-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-label", label);

    const triggerLabel = document.createElement("span");
    triggerLabel.className = "sort-trigger-label";
    trigger.appendChild(triggerLabel);

    const chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    chevron.setAttribute("class", "sort-chevron");
    chevron.setAttribute("viewBox", "0 0 24 24");
    chevron.setAttribute("width", "16");
    chevron.setAttribute("height", "16");
    chevron.setAttribute("fill", "none");
    chevron.setAttribute("stroke", "currentColor");
    chevron.setAttribute("stroke-width", "2");
    chevron.setAttribute("aria-hidden", "true");
    const chevronPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    chevronPath.setAttribute("d", "m6 9 6 6 6-6");
    chevron.appendChild(chevronPath);
    trigger.appendChild(chevron);

    const menu = document.createElement("ul");
    menu.className = "sort-menu";
    menu.setAttribute("role", "listbox");
    menu.setAttribute("aria-label", label);
    menu.hidden = true;
    trigger.setAttribute("aria-controls", "sort-menu");
    menu.id = "sort-menu";

    const items = options.map(({ value, label: text }, index) => {
      const item = document.createElement("li");
      item.className = "sort-option";
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", "false");
      item.dataset.value = value;
      item.id = `sort-option-${index}`;
      item.tabIndex = -1;
      item.textContent = text;
      menu.appendChild(item);
      return item;
    });

    let isOpen = false;

    function selectedItem() {
      return items.find((item) => item.dataset.value === select.value) || items[0];
    }

    function sync() {
      const current = selectedItem();
      triggerLabel.textContent = current ? current.textContent : "";
      trigger.setAttribute("aria-label", `${label}: ${current ? current.textContent : ""}`);
      items.forEach((item) => {
        const selected = item === current;
        item.setAttribute("aria-selected", String(selected));
        item.classList.toggle("is-selected", selected);
      });
    }

    function open(focusItem = selectedItem()) {
      if (isOpen) return;
      isOpen = true;
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      focusItem?.focus();
    }

    function close(returnFocus = false) {
      if (!isOpen) return;
      isOpen = false;
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      if (returnFocus) trigger.focus();
    }

    function choose(item) {
      if (!item) return;
      select.value = item.dataset.value;
      sync();
      close(true);
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }

    function moveFocus(item, delta) {
      if (!items.length) return;
      const index = items.indexOf(item);
      items[(index + delta + items.length) % items.length].focus();
    }

    trigger.addEventListener("click", () => {
      if (isOpen) close();
      else open();
    });

    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        open(event.key === "ArrowUp" ? items[items.length - 1] : selectedItem());
      } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        open(event.key === "Home" ? items[0] : items[items.length - 1]);
      }
    });

    menu.addEventListener("click", (event) => {
      const item = event.target instanceof Element ? event.target.closest(".sort-option") : null;
      if (item) choose(item);
    });

    document.addEventListener("pointerdown", (event) => {
      if (isOpen && !wrapper.contains(event.target)) close();
    });

    wrapper.addEventListener("focusout", (event) => {
      if (isOpen && !wrapper.contains(event.relatedTarget)) close();
    });

    select.hidden = true;
    wrapper.append(trigger, menu);
    sync();
  }

  function setupList(opts) {
    const grid = document.querySelector(opts.grid);
    if (!grid) return;
    const search = opts.search ? document.querySelector(opts.search) : null;
    const sortSelect = opts.sort ? document.querySelector(opts.sort) : null;
    if (sortSelect) setupSortDropdown(sortSelect);
    const moreButton = opts.more ? document.querySelector(opts.more) : null;
    const status = opts.status ? document.querySelector(opts.status) : null;
    const step = opts.page || 12;
    let shown = step;
    let activeTag = "";

    function compare(a, b, mode) {
      if (mode === "a-z") return a.dataset.name.localeCompare(b.dataset.name);
      if (mode === "z-a") return b.dataset.name.localeCompare(a.dataset.name);
      const aDate = new Date(a.dataset.created || 0).getTime();
      const bDate = new Date(b.dataset.created || 0).getTime();
      return mode === "oldest" ? aDate - bDate : bDate - aDate;
    }

    function render() {
      const terms = (search ? search.value : "").trim().toLowerCase().split(/\s+/).filter(Boolean);
      if (sortSelect) {
        [...grid.querySelectorAll("[data-card]")]
          .sort((a, b) => compare(a, b, sortSelect.value))
          .forEach((card) => grid.appendChild(card));
      }
      let matched = 0;
      grid.querySelectorAll("[data-card]").forEach((card) => {
        const okText = terms.every((term) => card.dataset.search.includes(term));
        const okTag = !activeTag || (card.dataset.tags || "").split("|").includes(activeTag);
        const ok = okText && okTag;
        card.hidden = !ok || matched >= shown;
        if (ok) matched += 1;
      });
      if (moreButton) {
        const remaining = matched - shown;
        moreButton.hidden = remaining <= 0;
        if (remaining > 0) {
          moreButton.textContent = `Show ${Math.min(step, remaining)} more (${remaining} left)`;
        }
      }
      if (status) {
        if (matched === 0) {
          status.textContent = opts.emptyText;
          status.hidden = false;
        } else if (terms.length || activeTag) {
          status.textContent = `Showing ${Math.min(shown, matched)} of ${matched} ${opts.noun}`;
          status.hidden = false;
        } else {
          status.hidden = true;
        }
      }
    }

    search?.addEventListener("input", () => {
      shown = step;
      render();
    });
    sortSelect?.addEventListener("change", render);
    moreButton?.addEventListener("click", () => {
      shown += step;
      render();
    });

    if (opts.tags) {
      document.addEventListener("click", (event) => {
        const button = event.target instanceof Element ? event.target.closest("[data-planet-tag]") : null;
        if (!button) return;
        event.preventDefault();
        const tag = (button.dataset.planetTag || "").toLowerCase();
        activeTag = activeTag === tag ? "" : tag;
        document.querySelectorAll("[data-planet-tag]").forEach((other) => {
          other.setAttribute(
            "aria-pressed",
            (other.dataset.planetTag || "").toLowerCase() === activeTag ? "true" : "false",
          );
        });
        shown = step;
        render();
      });
    }

    render();
  }

  // Maintainer directory (landing page)
  setupList({
    grid: "[data-maintainers]",
    search: "[data-search-input]",
    sort: "[data-sort-select]",
    more: "[data-maintainers-more]",
    status: "[data-empty-state]",
    page: 12,
    noun: "maintainers",
    emptyText: "No maintainers found",
  });

  const searchInput = document.querySelector("[data-search-input]");
  const shortcutLabel = document.querySelector("[data-shortcut-label]");
  if (shortcutLabel && /Mac|iPhone|iPod|iPad/i.test(navigator.userAgent)) {
    shortcutLabel.textContent = "⌘+k";
  }

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTyping =
      target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      searchInput?.focus();
    }
    if (!isTyping && event.key === "/") {
      event.preventDefault();
      searchInput?.focus();
    }
  });

  document.querySelector("[data-surprise]")?.addEventListener("click", () => {
    const cards = document.querySelectorAll("[data-maintainers] [data-card]");
    const card = cards[Math.floor(Math.random() * cards.length)];
    const href = card?.querySelector(".card-hit")?.getAttribute("href");
    if (href) window.location.href = href;
  });

  // Planet Forklore (global feed and author profile pages)
  setupList({
    grid: "[data-planet-posts]",
    search: "[data-planet-search]",
    more: "[data-planet-more]",
    status: "[data-planet-empty]",
    tags: true,
    page: 10,
    noun: "posts",
    emptyText: "No posts found",
  });

  // Scroll to top
  const scrollTopBtn = document.querySelector("[data-scroll-top]");
  if (scrollTopBtn) {
    const toggleScrollTop = () => {
      const scrolled = window.scrollY || document.documentElement.scrollTop || 0;
      scrollTopBtn.classList.toggle("is-visible", scrolled > 400);
    };
    toggleScrollTop();
    window.addEventListener("scroll", toggleScrollTop, { passive: true });
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
