
console.log("GTG Perfumes: JS initialized");


(function () {
  const toggle = document.querySelector(".hamburger");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
})();


(function () {
  const images = [
    "verient2.png",
    "varient3.png",
    "varient1.png",
  ];
  const main = document.querySelector(".gallery-main");
  const dots = Array.from(document.querySelectorAll(".gallery-dots .dot"));
  const thumbs = Array.from(document.querySelectorAll(".gallery-thumbs .thumb"));
  const prev = document.querySelector(".gallery-arrow.prev");
  const next = document.querySelector(".gallery-arrow.next");

  let index = 0;

  function setImage(i) {
    index = (i + images.length) % images.length;
    if (!main) return;
    main.style.opacity = "0";
    window.requestAnimationFrame(() => {
      main.src = images[index];
      main.onload = () => {
        main.style.opacity = "1";
      };
    });
    dots.forEach((d, di) => d.classList.toggle("is-active", di === index));
  }

  dots.forEach(d => d.addEventListener("click", () => setImage(Number(d.dataset.index))));
  thumbs.forEach(t => t.addEventListener("click", () => setImage(Number(t.dataset.index))));
  prev?.addEventListener("click", () => setImage(index - 1));
  next?.addEventListener("click", () => setImage(index + 1));

  setImage(index);
})();

(function () {
  const form = document.getElementById("productForm");
  const addToCart = document.getElementById("addToCart");
  const skuText = document.getElementById("skuText");

  const fragranceOptions = ["classic", "citrus", "woody"];
  const purchaseOptions = ["single", "double", "subscription"];

  function buildLink(fragrance, purchase) {
    return `https://example.com/cart?f=${fragrance}&p=${purchase}`;
  }

  function update() {
    const fragrance = form.querySelector('input[name="fragrance"]:checked')?.value || fragranceOptions[0];
    const purchase  = form.querySelector('input[name="purchase"]:checked')?.value || purchaseOptions[0];
    const url = buildLink(fragrance, purchase);
    addToCart.href = url;
    skuText.textContent = `SKU: ${fragrance}-${purchase}`;


    const singlePanel = document.querySelector(".panel-single");
    const doublePanel = document.querySelector(".panel-double");

    if (singlePanel && doublePanel) {
      if (purchase === "subscription") {
      
        singlePanel.hidden = false;
        doublePanel.hidden = true;
      } else if (purchase === "double") {
        singlePanel.hidden = true;
        doublePanel.hidden = false;
      } else {
        singlePanel.hidden = true;
        doublePanel.hidden = true;
      }
    }
  }

  form?.addEventListener("change", update);
  update();
})();


(function () {
  const stats = Array.from(document.querySelectorAll(".stat-number"));
  if (!stats.length) return;

  function animate(node) {
    const target = Number(node.dataset.target || "0");
    const duration = 1000; // ms
    const start = performance.now();

    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const val = Math.round(t * target);
      node.textContent = String(val);
      if (t < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  stats.forEach(s => io.observe(s));
})();


(function () {
  if ("loading" in HTMLImageElement.prototype) return;
  const imgs = document.querySelectorAll("img[loading='lazy']");
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const img = e.target;
        img.src = img.getAttribute("src"); 
        obs.unobserve(img);
      }
    });
  });
  imgs.forEach(img => observer.observe(img));
})();
