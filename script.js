// スクロールで要素をふわっと出す。動きを減らす設定のときは何もしない
(function revealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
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
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  items.forEach((el) => observer.observe(el));
})();

// 発表資料をページ内でめくるビューア。<dialog> が使えないブラウザでは、リンク先の PDF をそのまま開く
(function slideViewer() {
  const dialog = document.querySelector(".viewer");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const img = dialog.querySelector(".viewer-img");
  const title = dialog.querySelector(".viewer-title");
  const count = dialog.querySelector(".viewer-count");
  const pdf = dialog.querySelector(".viewer-pdf");
  const prev = dialog.querySelector(".prev");
  const next = dialog.querySelector(".next");
  const bar = dialog.querySelector(".viewer-progress span");

  let deck = "";
  let total = 0;
  let index = 1;
  let label = "";

  const src = (n) => `slides/${deck}/${String(n).padStart(2, "0")}.webp`;

  function preload(n) {
    if (n >= 1 && n <= total) new Image().src = src(n);
  }

  function show(n) {
    index = Math.min(Math.max(n, 1), total);
    img.src = src(index);
    img.alt = `${label}（${index} / ${total} 枚目）`;
    count.textContent = `${index} / ${total}`;
    prev.disabled = index === 1;
    next.disabled = index === total;
    bar.style.width = `${(index / total) * 100}%`;
    preload(index + 1);
    preload(index - 1);
  }

  function open(trigger) {
    deck = trigger.dataset.deck;
    total = Number(trigger.dataset.count);
    label = trigger.dataset.title;
    title.textContent = label;
    pdf.href = trigger.getAttribute("href");
    show(Number(trigger.dataset.start) || 1);
    dialog.showModal();
    next.focus();
  }

  document.querySelectorAll("[data-deck]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      // 新しいタブで開く操作（Ctrl・⌘・中クリック）は、そのまま PDF に任せる
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      open(trigger);
    });
  });

  prev.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));
  dialog.querySelector(".viewer-close").addEventListener("click", () => dialog.close());

  // 枠の外（背景）を押したら閉じる
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      show(1);
    } else if (event.key === "End") {
      event.preventDefault();
      show(total);
    }
  });

  // スマホの左右スワイプでめくる
  let startX = null;
  const stage = dialog.querySelector(".viewer-stage");
  stage.addEventListener("touchstart", (event) => {
    startX = event.touches[0].clientX;
  }, { passive: true });
  stage.addEventListener("touchend", (event) => {
    if (startX === null) return;
    const dx = event.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });

  // 閉じたら画像を外して、次に開いたとき前の資料が一瞬見えないようにする
  dialog.addEventListener("close", () => {
    img.removeAttribute("src");
  });
})();
