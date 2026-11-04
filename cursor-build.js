(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !document.body) return;

  const layer = document.createElement("div");
  layer.id = "cursor-build-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  const people = [
    {name:"Alex", color:"#1677e8", x:0.12, y:0.22},
    {name:"Jordan", color:"#7b45c6", x:0.82, y:0.2},
    {name:"Taylor", color:"#087f68", x:0.22, y:0.76},
    {name:"Morgan", color:"#c15b20", x:0.76, y:0.72},
    {name:"Casey", color:"#bd3f70", x:0.5, y:0.48}
  ];
  const cursors = people.map((person, index) => {
    const node = document.createElement("div");
    node.className = "build-cursor";
    node.style.setProperty("--cursor-color", person.color);
    node.innerHTML = '<svg viewBox="0 0 28 34" aria-hidden="true"><path d="M2 1.5v25l6.8-6.4 4.2 10.1 4.3-1.8-4.4-9.8 9.7-.3L2 1.5Z" fill="#fff" stroke="#101820" stroke-width="1.7" stroke-linejoin="round"/><path d="m3.8 5.2 14.2 12.1-5.8.2-4.2 4Z" fill="#dce8f5"/></svg><span class="cursor-label"></span>';
    node.querySelector(".cursor-label").textContent = person.name;
    layer.appendChild(node);
    return {...person, node, x:innerWidth * person.x, y:innerHeight * person.y, tx:innerWidth * person.x, ty:innerHeight * person.y, busy:false};
  });

  const selector = ".hero-copy,.hero-visual,.section-top h2,.work-card,.about-statement,.principles > div,.cap,.contact-inner h2";
  const targets = [...document.querySelectorAll(selector)];
  const queue = targets.map((el, index) => {
    el.setAttribute("data-build-target", "");
    el.classList.add("build-pending");
    return {el, index, done:false};
  });
  let next = 0;
  let active = 0;
  let lastScroll = window.scrollY;
  let lastAssign = 0;

  function moveTo(cursor, target) {
    const rect = target.getBoundingClientRect();
    cursor.tx = Math.max(14, Math.min(innerWidth - 35, rect.left + Math.min(rect.width * .35, 110)));
    cursor.ty = Math.max(92, Math.min(innerHeight - 55, rect.top + Math.min(rect.height * .32, 70)));
    cursor.busy = true;
    cursor.node.classList.add("is-visible");
    const delay = 720 + Math.random() * 360;
    window.setTimeout(() => {
      target.classList.remove("build-pending");
      target.classList.add("build-ready");
      cursor.node.classList.add("is-clicking");
      window.setTimeout(() => cursor.node.classList.remove("is-clicking"), 300);
      window.setTimeout(() => { cursor.busy = false; }, 500);
    }, delay);
  }

  function assignVisible() {
    const now = performance.now();
    if (now - lastAssign < 180) return;
    lastAssign = now;
    const visible = queue.filter(item => !item.done && item.el.getBoundingClientRect().top < innerHeight * .88 && item.el.getBoundingClientRect().bottom > 80);
    visible.forEach(item => {
      if (item.done) return;
      const cursor = cursors.find(c => !c.busy);
      if (!cursor) return;
      item.done = true;
      moveTo(cursor, item.el);
    });
  }

  function tick() {
    cursors.forEach(cursor => {
      cursor.x += (cursor.tx - cursor.x) * .075;
      cursor.y += (cursor.ty - cursor.y) * .075;
      cursor.node.style.transform = `translate3d(${cursor.x}px,${cursor.y}px,0)`;
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  const onScroll = () => {
    if (Math.abs(window.scrollY - lastScroll) > 2) {
      lastScroll = window.scrollY;
      assignVisible();
    }
  };
  window.addEventListener("scroll", onScroll, {passive:true});
  window.addEventListener("resize", () => {
    cursors.forEach(c => { if (!c.busy) { c.tx = Math.min(innerWidth - 35, c.x); c.ty = Math.min(innerHeight - 55, c.y); } });
    assignVisible();
  });
  window.addEventListener("load", () => {
    assignVisible();
    window.setTimeout(assignVisible, 500);
  }, {once:true});
  assignVisible();
  window.setTimeout(assignVisible, 450);
})();