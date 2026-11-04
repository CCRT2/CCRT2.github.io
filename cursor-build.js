(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !document.body || document.querySelector("#cursor-build-layer")) return;

  const layer = document.createElement("div");
  layer.id = "cursor-build-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  const crew = [
    {name:"Alex", role:"LAYOUT", color:"#1677e8", x:.08, y:.22},
    {name:"Jordan", role:"INTERFACE", color:"#7b45c6", x:.86, y:.18},
    {name:"Taylor", role:"SYSTEMS", color:"#087f68", x:.16, y:.78},
    {name:"Morgan", role:"VISUALS", color:"#c15b20", x:.82, y:.76},
    {name:"Casey", role:"QA", color:"#bd3f70", x:.48, y:.5}
  ];

  const hud = document.createElement("aside");
  hud.className = "build-hud";
  hud.setAttribute("aria-hidden", "true");
  hud.innerHTML = '<div class="build-hud-head"><span class="build-live-dot"></span><span>LIVE BUILD TEAM</span><b>ONLINE</b></div><div class="build-hud-crew"></div><div class="build-hud-foot"><span class="build-status">Waiting for sections</span><span class="build-count">0 / 0</span></div><div class="build-progress"><i></i></div>';
  layer.appendChild(hud);
  const crewList = hud.querySelector(".build-hud-crew");
  const status = hud.querySelector(".build-status");
  const count = hud.querySelector(".build-count");
  const progress = hud.querySelector(".build-progress i");

  const cursors = crew.map((person, index) => {
    const node = document.createElement("div");
    node.className = "build-cursor";
    node.style.setProperty("--cursor-color", person.color);
    node.innerHTML = '<svg viewBox="0 0 28 34" aria-hidden="true"><path d="M2 1.5v25l6.8-6.4 4.2 10.1 4.3-1.8-4.4-9.8 9.7-.3L2 1.5Z" fill="#fff" stroke="#101820" stroke-width="1.7" stroke-linejoin="round"/><path d="m3.8 5.2 14.2 12.1-5.8.2-4.2 4Z" fill="#dce8f5"/></svg><span class="cursor-label"></span>';
    node.querySelector(".cursor-label").textContent = person.name + " · " + person.role;
    layer.appendChild(node);
    const line = document.createElement("div");
    line.className = "build-crew-member";
    line.innerHTML = '<span class="build-member-dot"></span><span class="build-member-name"></span><small>STANDBY</small>';
    line.querySelector(".build-member-dot").style.background = person.color;
    line.querySelector(".build-member-name").textContent = person.name;
    crewList.appendChild(line);
    return {...person, node, line, x:innerWidth*person.x, y:innerHeight*person.y, tx:innerWidth*person.x, ty:innerHeight*person.y, busy:false};
  });

  const selector = ".hero-copy,.hero-visual,.section-top h2,.work-card,.about-statement,.principles > div,.cap,.contact-inner h2";
  const targets = [...document.querySelectorAll(selector)].map((el, index) => {
    el.setAttribute("data-build-target", "");
    el.classList.add("build-pending");
    return {el, index, done:false};
  });
  let completed = 0;
  let activeJobs = 0;
  let assignTimer = 0;

  function updateHud(message) {
    count.textContent = completed + " / " + targets.length;
    progress.style.width = (targets.length ? completed / targets.length * 100 : 0) + "%";
    status.textContent = message || (activeJobs ? "Assembling interface" : completed === targets.length ? "Build complete" : "Waiting for sections");
  }
  function setCrewState(cursor, text) {
    cursor.line.querySelector("small").textContent = text;
    cursor.line.classList.toggle("is-working", text === "BUILDING");
  }

  function build(item, cursor) {
    item.done = true;
    activeJobs++;
    setCrewState(cursor, "BUILDING");
    const rect = item.el.getBoundingClientRect();
    cursor.tx = Math.max(12, Math.min(innerWidth - 38, rect.left + Math.min(rect.width * (.25 + (item.index % 3) * .15), 150)));
    cursor.ty = Math.max(92, Math.min(innerHeight - 62, rect.top + Math.min(rect.height * .25, 75)));
    cursor.busy = true;
    cursor.node.classList.add("is-visible");
    updateHud("Building " + (item.el.querySelector("h2,h3")?.textContent.trim() || "page section").slice(0, 25));

    const delay = 850 + Math.random() * 450;
    window.setTimeout(() => {
      item.el.classList.remove("build-pending");
      item.el.classList.add("build-ready");
      cursor.node.classList.add("is-clicking");
      window.setTimeout(() => cursor.node.classList.remove("is-clicking"), 380);
      completed++;
      activeJobs--;
      setCrewState(cursor, "READY");
      updateHud(completed === targets.length ? "All sections assembled" : "Build team working");
      window.setTimeout(() => {
        cursor.busy = false;
        setCrewState(cursor, "STANDBY");
        assignVisible();
      }, 650);
    }, delay);
  }

  function assignVisible() {
    if (assignTimer) return;
    assignTimer = window.setTimeout(() => {
      assignTimer = 0;
      const visible = targets.filter(item => !item.done && item.el.getBoundingClientRect().top < innerHeight * .92 && item.el.getBoundingClientRect().bottom > 80);
      for (const item of visible) {
        const cursor = cursors.find(person => !person.busy);
        if (!cursor) break;
        build(item, cursor);
      }
    }, 100);
  }

  function tick() {
    for (const cursor of cursors) {
      cursor.x += (cursor.tx - cursor.x) * .085;
      cursor.y += (cursor.ty - cursor.y) * .085;
      cursor.node.style.transform = "translate3d(" + cursor.x + "px," + cursor.y + "px,0)";
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) assignVisible();
  }, {rootMargin:"0px 0px 12% 0px", threshold:.02});
  targets.forEach(item => observer.observe(item.el));

  let scrollFrame = false;
  window.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = true;
    requestAnimationFrame(() => { scrollFrame = false; assignVisible(); });
  }, {passive:true});
  window.addEventListener("resize", assignVisible);
  updateHud(targets.length ? "Waiting for first section" : "No build targets on this page");
  assignVisible();
})();