const products = [
  {
    id: "veil-complexion-brush",
    name: "Veil Complexion Brush",
    category: "face",
    categoryLabel: "Face Brush",
    description:
      "A softly domed complexion brush for diffused powders, quiet bronzing, and coverage that remains close to skin.",
    useCase: "Powder, bronzer, soft foundation blending",
    finish: "Airbrushed natural diffusion",
    fibers: "Silk-soft vegan fibers",
    handle: "Weighted warm taupe handle",
    visualClass: "face-detail",
    materials:
      "The Veil Complexion Brush pairs ultra-soft vegan fibers with a brushed champagne ferrule and a balanced taupe handle. Its rounded density lets product settle into skin without visible edges.",
    tutorial: [
      "Sweep the brush across pressed or loose powder with light pressure.",
      "Tap away excess, then buff from the center of the face outward.",
      "Use the tapered edge to soften bronzer or veil visible texture."
    ],
    tags: ["Complexion", "Powder", "Cream"]
  },
  {
    id: "aura-sculpt-brush",
    name: "Aura Sculpt Brush",
    category: "face",
    categoryLabel: "Face Brush",
    description:
      "An angled face brush that follows natural contours for low-contrast dimension and controlled warmth.",
    useCase: "Contour, blush, cream color",
    finish: "Seamless sculpted warmth",
    fibers: "Tapered vegan fiber blend",
    handle: "Long balanced handle",
    visualClass: "face-detail",
    materials:
      "A tapered fiber profile and angled head support precision without striping. The ferrule preserves movement at the tip while keeping control at the base.",
    tutorial: [
      "Load color onto the longest edge of the brush head.",
      "Glide under cheekbones or across the cheek plane using short strokes.",
      "Blend upward with the clean side for a softened, lifted finish."
    ],
    tags: ["Sculpt", "Blush", "Cream"]
  },
  {
    id: "trace-eye-brush",
    name: "Trace Eye Brush",
    category: "eye",
    categoryLabel: "Eye Brush",
    description:
      "A slim eye brush for exact shadow placement, softened liner work, and definition that stays restrained.",
    useCase: "Shadow detail, liner, lower lash softness",
    finish: "Delicate definition",
    fibers: "Fine tapered vegan fibers",
    handle: "Slim precision handle",
    visualClass: "eye-detail",
    materials:
      "Fine tapered fibers are arranged in a compact silhouette for detail work. A slim handle supports controlled gestures around the lash line and crease without heaviness.",
    tutorial: [
      "Pick up a small amount of shadow with the brush tip.",
      "Press along the lash line or outer corner for targeted placement.",
      "Use feather-light strokes to blur edges without expanding the shape."
    ],
    tags: ["Eyes", "Detail", "Definition"]
  },
  {
    id: "soft-focus-eye-brush",
    name: "Soft Focus Eye Brush",
    category: "eye",
    categoryLabel: "Eye Brush",
    description:
      "A tapered blending brush that creates gentle gradients across the lid, crease, and outer corner.",
    useCase: "Transition shades, crease blending",
    finish: "Soft gradient shadow",
    fibers: "Flexible vegan fibers",
    handle: "Featherweight eye handle",
    visualClass: "eye-detail",
    materials:
      "Flexible fibers bloom at the tip to diffuse pigment gradually, while the lightweight handle keeps blending relaxed, precise, and quiet.",
    tutorial: [
      "Hold the brush near the end of the handle to reduce pressure.",
      "Move through the crease in small circular motions.",
      "Layer color slowly until the gradient feels seamless."
    ],
    tags: ["Eyes", "Blend", "Gradient"]
  },
  {
    id: "daily-ritual-set",
    name: "Daily Ritual Set",
    category: "set",
    categoryLabel: "Brush Set",
    description:
      "A four-piece edit for complexion, blush, blending, and definition in an everyday routine with no excess.",
    useCase: "Complete daily routine",
    finish: "Polished and natural",
    fibers: "Mixed-density vegan fibers",
    handle: "Coordinated taupe handles",
    visualClass: "set-detail",
    materials:
      "The Daily Ritual Set combines mixed-density vegan fibers with coordinated handles for a complete yet streamlined kit. Each brush is chosen to avoid overlap while preserving the essential gestures.",
    tutorial: [
      "Start with complexion blending, using broad circular motions.",
      "Add warmth and color with the angled face brush.",
      "Finish by defining eyes with the smaller blending and detail tools."
    ],
    tags: ["Set", "Everyday", "Travel"]
  },
  {
    id: "artist-edit-set",
    name: "Artist Edit Set",
    category: "set",
    categoryLabel: "Brush Set",
    description:
      "A focused six-piece collection for creators and enthusiasts who want refined control across textures.",
    useCase: "Detailed artistry, content routines",
    finish: "Controlled professional polish",
    fibers: "Professional vegan fiber system",
    handle: "Extended balanced handles",
    visualClass: "set-detail",
    materials:
      "This extended set adds detail, sculpt, and blending variations for more expressive routines. Consistent handle balance keeps each tool familiar while every fiber shape remains specialized.",
    tutorial: [
      "Map complexion first with the largest brush, keeping coverage sheer.",
      "Switch to sculpt and blush tools to build dimension in translucent layers.",
      "Use eye detail brushes last for quiet definition that photographs softly."
    ],
    tags: ["Set", "Creator", "Professional"]
  }
];

const categoryNames = {
  all: "All",
  face: "Face Brushes",
  eye: "Eye Brushes",
  set: "Brush Sets"
};

function initializeNavigation() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-site-nav]");

  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (!toggle || !nav) {
    return;
  }

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initializeRevealAnimation() {
  const sections = document.querySelectorAll(".section-reveal");

  if (!("IntersectionObserver" in window)) {
    sections.forEach((section) => section.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  sections.forEach((section, index) => {
    section.style.transitionDelay = `${Math.min(index * 80, 240)}ms`;
    observer.observe(section);
  });
}

function createProductCard(product) {
  const tags = product.tags.map((tag) => `<span class="pill">${tag}</span>`).join("");

  return `
    <article class="product-card" data-category="${product.category}">
      <div class="product-portrait ${product.visualClass}" aria-label="${product.name} product image"></div>
      <div class="product-card-body">
        <p class="eyebrow">${product.categoryLabel}</p>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-meta">${tags}</div>
        <a class="text-link" href="product-detail.html?id=${product.id}">View details</a>
      </div>
    </article>
  `;
}

function initializeProductListing() {
  const grid = document.querySelector("[data-product-grid]");
  const filterButtons = document.querySelectorAll("[data-filter]");

  if (!grid) {
    return;
  }

  grid.innerHTML = products.map(createProductCard).join("");

  const params = new URLSearchParams(window.location.search);
  const requestedCategory = params.get("category");
  const initialFilter = categoryNames[requestedCategory] ? requestedCategory : "all";

  const applyFilter = (category) => {
    grid.querySelectorAll(".product-card").forEach((card) => {
      const shouldShow = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !shouldShow);
    });

    filterButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.filter === category);
    });
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      const url = new URL(window.location.href);

      if (category === "all") {
        url.searchParams.delete("category");
      } else {
        url.searchParams.set("category", category);
      }

      window.history.replaceState({}, "", url);
      applyFilter(category);
    });
  });

  applyFilter(initialFilter);
}

function initializeProductDetail() {
  const detailRoot = document.querySelector("[data-product-detail]");

  if (!detailRoot) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const product = products.find((item) => item.id === params.get("id")) || products[0];

  document.title = `Aurin | ${product.name}`;
  detailRoot.querySelector("[data-detail-category]").textContent = product.categoryLabel;
  detailRoot.querySelector("[data-detail-name]").textContent = product.name;
  detailRoot.querySelector("[data-detail-description]").textContent = product.description;
  detailRoot.querySelector("[data-detail-materials]").textContent = product.materials;

  const specs = [
    ["Use case", product.useCase],
    ["Finish", product.finish],
    ["Fibers", product.fibers],
    ["Handle", product.handle]
  ];

  detailRoot.querySelector("[data-detail-specs]").innerHTML = specs
    .map(([term, detail]) => `<div><dt>${term}</dt><dd>${detail}</dd></div>`)
    .join("");

  detailRoot.querySelector("[data-detail-gallery]").innerHTML = ["Hero angle", "Ferrule detail", "Profile view"]
    .map(
      (label) => `
        <div class="gallery-frame" aria-label="${product.name} ${label}">
          <div class="product-portrait ${product.visualClass}"></div>
        </div>
      `
    )
    .join("");

  detailRoot.querySelector("[data-detail-tutorial]").innerHTML = product.tutorial
    .map((step) => `<li><p>${step}</p></li>`)
    .join("");
}

initializeNavigation();
initializeRevealAnimation();
initializeProductListing();
initializeProductDetail();
