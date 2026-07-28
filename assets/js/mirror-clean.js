document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  initVideos();
  initAccordions();
  initGalleries();
});

function initMenu() {
  const body = document.body;
  const buttons = document.querySelectorAll(".header-burger-btn");
  const menu = document.querySelector(".header-menu");

  if (!buttons.length || !menu) return;

  function setOpen(isOpen) {
    body.classList.toggle("header--menu-open", isOpen);
    buttons.forEach((button) => {
      button.setAttribute("aria-expanded", String(isOpen));
      button.setAttribute("aria-label", isOpen ? "Close Menu" : "Open Menu");
    });
  }

  buttons.forEach((button) => {
    button.setAttribute("aria-controls", "header-menu");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Open Menu");
    button.addEventListener("click", () => {
      setOpen(!body.classList.contains("header--menu-open"));
    });
  });

  menu.id = menu.id || "header-menu";
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function initVideos() {
  document.querySelectorAll(".sqs-video-wrapper[data-html]").forEach((wrapper) => {
    if (wrapper.querySelector("iframe")) return;

    const html = wrapper.getAttribute("data-html");
    if (!html) return;

    const template = document.createElement("template");
    template.innerHTML = html.trim();
    const iframe = template.content.querySelector("iframe");
    if (!iframe) return;

    iframe.setAttribute("loading", "lazy");
    iframe.style.border = "0";
    wrapper.querySelector(".sqs-video-overlay")?.remove();
    wrapper.appendChild(iframe);
  });

  document.querySelectorAll("[data-config-embed-video]").forEach((wrapper) => {
    if (wrapper.querySelector("iframe")) return;

    let config;
    try {
      config = JSON.parse(wrapper.getAttribute("data-config-embed-video") || "{}");
    } catch {
      return;
    }

    if (!config.oembedHtml) return;

    const template = document.createElement("template");
    template.innerHTML = config.oembedHtml.trim();
    const iframe = template.content.querySelector("iframe");
    if (!iframe) return;

    iframe.setAttribute("loading", "lazy");
    iframe.style.border = "0";
    wrapper.appendChild(iframe);
  });
}

function initAccordions() {
  document.querySelectorAll(".accordion-items-container").forEach((container) => {
    const allowMultiple = container.getAttribute("data-should-allow-multiple-open-items") === "true";
    const items = Array.from(container.querySelectorAll(".accordion-item"));

    function setItemOpen(item, isOpen) {
      const button = item.querySelector(".accordion-item__click-target");
      const dropdown = item.querySelector(".accordion-item__dropdown");
      if (!button || !dropdown) return;

      button.setAttribute("aria-expanded", String(isOpen));
      dropdown.classList.toggle("accordion-item__dropdown--open", isOpen);
      item.classList.toggle("accordion-item--open", isOpen);
    }

    items.forEach((item, index) => {
      const button = item.querySelector(".accordion-item__click-target");
      if (!button) return;

      const shouldOpen =
        button.getAttribute("aria-expanded") === "true" ||
        (index === 0 && container.getAttribute("data-is-expanded-first-item") === "true");

      setItemOpen(item, shouldOpen);

      button.addEventListener("click", () => {
        const isOpen = button.getAttribute("aria-expanded") === "true";
        if (!allowMultiple && !isOpen) {
          items.forEach((otherItem) => {
            if (otherItem !== item) setItemOpen(otherItem, false);
          });
        }
        setItemOpen(item, !isOpen);
      });
    });
  });
}

function initGalleries() {
  document.querySelectorAll(".gallery-masonry").forEach((gallery) => {
    let props = {};
    try {
      props = JSON.parse(gallery.getAttribute("data-props") || "{}");
    } catch {
      props = {};
    }

    const columns = Number.parseInt(props.numColumns || gallery.dataset.numColumns || "2", 10);
    const gap = Number.parseInt(props.gutter || gallery.dataset.gutter || "0", 10);
    gallery.style.setProperty("--mirror-gallery-columns", String(Number.isFinite(columns) ? columns : 2));
    gallery.style.setProperty("--mirror-gallery-gap", Number.isFinite(gap) ? gap + "px" : "0px");

    gallery.querySelectorAll(".gallery-masonry-item").forEach((item) => {
      item.setAttribute("data-show", "");
      item.setAttribute("data-loaded", "");
      item.querySelectorAll("img[src]").forEach((image) => {
        image.setAttribute("loading", "eager");
        if (!image.complete) {
          image.src = image.getAttribute("src");
        }
      });
    });

    gallery.querySelectorAll(".gallery-masonry-lightbox-link").forEach((link) => {
      const image = link.querySelector("img[src]");
      if (image && link.getAttribute("href")?.startsWith("?itemId=")) {
        link.setAttribute("href", image.getAttribute("src"));
      }
    });

    gallery.querySelector(".gallery-masonry-wrapper")?.classList.add("gallery-masonry-wrapper--ready");
  });
}
