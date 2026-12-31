(() => {
  const C = window.CONTENT;
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const rand = (a, b) => a + Math.random() * (b - a);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const screens = [...document.querySelectorAll(".screen")];
  const root = document.documentElement;
  let current = 0, W = innerWidth, H = innerHeight;

  // Splits text into words that are uncovered one after another. Returns the total ms.
  const handwrite = (box, text, perChar, t = 0) => {
    text.split(/\s+/).forEach((word) => {
      const w = el("span", "w", word), d = Math.max(90, word.length * perChar);
      w.style.setProperty("--d", `${d}ms`);
      w.style.setProperty("--t", `${t}ms`);
      w.dataset.t = t;
      t += d + perChar * 0.6;
      box.append(w, " ");
    });
    return t;
  };

  /* ── houses ── */
  const small = `<svg viewBox="0 0 76 72"><defs><radialGradient id="hg"><stop stop-color="#ffc870" stop-opacity=".7"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient></defs><circle cx="38" cy="44" r="48" fill="url(#hg)"/><path d="M54 8h8v18h-8z" fill="#2c1828"/><path d="M12 30h52v42H12z" fill="#3d2230"/><path d="M4 33L38 4l34 29z" fill="#2c1828"/><rect x="21" y="38" width="16" height="17" rx="1.5" fill="#ffd894"/><path d="M29 38v17M21 46.500h16" stroke="#3d2230" stroke-width="2"/><path d="M45 72V46h12v26z" fill="#8a4a3c"/></svg>`;
  $("#house-a").innerHTML = $("#house-b").innerHTML = small;
  $("#house-one").innerHTML = `<svg viewBox="0 0 150 128"><circle cx="75" cy="78" r="98" fill="url(#hg)"/><path d="M108 14h14v32h-14z" fill="#2c1828"/><path d="M20 54h110v74H20z" fill="#3d2230"/><path d="M6 58L75 5l69 53z" fill="#2c1828"/><rect x="37" y="60" width="76" height="50" rx="3" fill="#ffd38a"/><svg x="39" y="62" width="72" height="46.500">${window.WINDOW_COUPLE}</svg><rect x="37" y="60" width="76" height="50" rx="3" fill="none" stroke="#2c1828" stroke-width="4"/></svg>`;
  $("#city-a").textContent = C.hisCity;
  $("#city-b").textContent = C.herCity;
  const placeHouses = () => {
    const far = Math.min(W / 2 - 52, 420), near = 42;
    const x = far + (near - far) * (current / (screens.length - 1));
    const one = $("#land").classList.contains("together");
    const at = one ? 0 : x;
    $("#house-a").style.transform = `translateX(${-at}px)`;
    $("#house-b").style.transform = `translateX(${at}px)`;
    $("#city-a").style.transform = `translateX(${-at}px)`;
    $("#city-b").style.transform = `translateX(${at}px)`;
    $("#thread").style.transform = `scaleX(${Math.max(0.02, (2 * at - 26) / W)})`;
  };

  /* ── moving between screens ── */
  const enter = {}, leave = {};
  const show = (i) => {
    const old = screens[current].id;
    current = i;
    screens.forEach((s, n) => { s.classList.toggle("on", n === i); s.inert = n !== i; });
    $("#back").hidden = i === 0;
    if (old !== screens[i].id && leave[old]) leave[old]();
    placeHouses();
    if (enter[screens[i].id]) enter[screens[i].id]();
  };
  const go = (i) => { if (i < screens.length && i !== current) { history.pushState({ i }, ""); show(i); } };
  addEventListener("popstate", (e) => show((e.state && e.state.i) || 0));
  $("#back").onclick = () => history.back();
  let moving = 0;
  screens.forEach((s, i) => {
    const b = s.querySelector(".next.wait");
    if (b) b.onclick = () => { if (Date.now() - moving > 900) { moving = Date.now(); go(i + 1); } };
  });
  const ready = (id) => $("#" + id).classList.add("ready");

  /* ── sound. No volume changes: iPhones ignore them, so the fade-in is baked into song.mp3 ── */
  const song = $("#song"), voice = $("#voice"), music = $("#music"), vbtn = $("#voice-btn");
  let wantMusic = true, voiceOn = false;
  const playSong = () => { if (wantMusic && !voiceOn && !document.hidden) { const p = song.play(); if (p) p.catch(() => {}); } };
  song.addEventListener("playing", () => { music.hidden = false; });
  music.onclick = () => {
    wantMusic = !wantMusic;
    wantMusic ? playSong() : song.pause();
    music.classList.toggle("off", !wantMusic);
    music.setAttribute("aria-label", wantMusic ? "Pause music" : "Play music");
  };
  const voiceState = (on) => {
    voiceOn = on;
    vbtn.classList.toggle("playing", on);
    if (on) song.pause(); else if (!music.hidden) playSong();
  };
  vbtn.onclick = () => {
    if (voiceOn) return voice.pause();
    voiceState(true);
    const p = voice.play();
    if (p) p.catch(() => voiceState(false));
  };
  // Slider: drag back (or forward) and it carries on from there.
  const seek = $("#seek"), row = $("#seek-row");
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  let dragging = false;
  const paint = (now) => {
    const all = voice.duration;
    if (!isFinite(all) || !all) return;
    if (!dragging) seek.value = (now / all) * 1000;
    seek.style.setProperty("--p", `${seek.value / 10}%`);
    seek.setAttribute("aria-valuetext", mmss(now));
    $("#t-now").textContent = mmss(now);
    $("#t-all").textContent = mmss(all);
  };
  ["loadedmetadata", "durationchange"].forEach((e) => voice.addEventListener(e, () => { row.hidden = !isFinite(voice.duration); paint(voice.currentTime); }));
  voice.addEventListener("timeupdate", () => { if (!dragging) paint(voice.currentTime); });
  seek.addEventListener("input", () => { dragging = true; paint((seek.value / 1000) * voice.duration); });
  seek.addEventListener("change", () => {
    dragging = false;
    voice.currentTime = Math.min((seek.value / 1000) * voice.duration, voice.duration - 0.3);
    if (!voiceOn) vbtn.onclick();
  });
  voice.addEventListener("pause", () => voiceState(false));
  voice.addEventListener("ended", () => voiceState(false));
  // Show the voice button only when voice.m4a is really there.
  if (location.protocol === "file:") {
    voice.addEventListener("loadedmetadata", () => { vbtn.hidden = false; });
    voice.preload = "metadata";
  } else {
    fetch("voice.m4a", { method: "HEAD" })
      .then((r) => { if (r.ok && !/html/.test(r.headers.get("content-type") || "")) { vbtn.hidden = false; voice.preload = "metadata"; } })
      .catch(() => {});
  }

  /* ── 1. envelope ── */
  $(".env-name").textContent = C.envelope;
  const line = $("#letter-line");
  line.className = "ink";
  const lineTime = handwrite(line, C.letterLine, 75);
  let opening = false;
  $("#envelope").onclick = () => {
    if (opening) return;
    opening = true;
    playSong(); // must happen inside the tap, or phones block it
    $("#envelope").classList.add("open");
    setTimeout(() => line.classList.add("write"), calm ? 0 : 2100);
    setTimeout(() => {
      go(1);
      setTimeout(() => { $("#envelope").classList.remove("open"); line.classList.remove("write"); opening = false; }, 1500);
    }, calm ? 2500 : 2100 + lineTime + 1900);
  };

  /* ── 2. polaroids ── */
  const stack = $("#stack");
  let order = C.polaroids.map(([scene, caption], i) => {
    const f = el("figure", "shot"), pic = el("div", "pic");
    pic.innerHTML = window.SCENES[scene];
    f.append(pic, el("figcaption", "", caption));
    f.tilt = [-1.5, 2.4, -2.8, 1.8, -2][i % 5];
    stack.append(f);
    return f;
  });
  let busy = false;
  const arrange = () => order.forEach((f, i) => {
    f.style.zIndex = 10 - i;
    f.style.setProperty("--r", `${i ? f.tilt * 1.6 : f.tilt * 0.5}deg`);
    f.style.setProperty("--dy", `${Math.min(i, 2) * 5}px`);
    f.classList.toggle("top", i === 0 && screens[current].id === "s-photos");
    f.style.opacity = i > 2 ? 0 : 1;
    f.setAttribute("aria-hidden", i !== 0);
  });
  const nextPhoto = (dir = -1) => {
    if (busy || order.length < 2) return; // the last picture stays
    busy = true;
    const f = order[0];
    f.classList.remove("drag");
    f.style.transform = `translate(${dir * W}px,-20px) rotate(${dir * 14}deg)`;
    setTimeout(() => {
      order.shift().remove();
      arrange();
      busy = false;
      if (order.length < 2) {
        stack.removeAttribute("role");
        stack.removeAttribute("tabindex");
        stack.setAttribute("aria-label", "Our pictures");
        stack.style.cursor = "default";
        setTimeout(() => ready("s-photos"), 1800);
      }
    }, calm ? 20 : 620);
    $("#photo-hint").style.opacity = 0;
  };
  // Either direction moves on, and touches that start at the very edge are left
  // to the phone, so a photo swipe never fights the back gesture.
  let sx = null, sy = 0, dx = 0;
  stack.addEventListener("pointerdown", (e) => {
    if (busy || order.length < 2 || !e.isPrimary) return;
    sx = e.clientX; sy = e.clientY; dx = 0;
    if (sx < 28 || sx > W - 28) { sx = null; return; }
    try { stack.setPointerCapture(e.pointerId); } catch (_) {}
  });
  stack.addEventListener("pointermove", (e) => {
    if (sx === null) return;
    dx = e.clientX - sx;
    if (Math.abs(dx) < 6) return;
    order[0].classList.add("drag");
    order[0].style.transform = `translateX(${dx}px) rotate(${dx / 24}deg)`;
  });
  const drop = (e) => {
    if (sx === null) return;
    const tap = Math.abs(dx) < 8 && Math.abs(e.clientY - sy) < 12;
    sx = null;
    order[0].classList.remove("drag");
    if (e.type === "pointerup" && (tap || Math.abs(dx) > 45)) nextPhoto(dx > 8 ? 1 : -1);
    else order[0].style.transform = "";
  };
  stack.addEventListener("pointerup", drop);
  stack.addEventListener("pointercancel", drop);
  stack.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); nextPhoto(); } });
  enter["s-photos"] = arrange;
  leave["s-photos"] = () => setTimeout(arrange, 1300);
  arrange();

  /* ── 3. messages ── */
  let said = -1, sayTimer, sayAt = 0;
  const say = () => {
    clearTimeout(sayTimer);
    if (said >= C.messages.length - 1) return ready("s-messages");
    const box = $("#message"), old = box.lastElementChild;
    if (old) { old.classList.remove("in"); setTimeout(() => old.remove(), 1400); }
    const raw = C.messages[++said], big = raw[0] === "*", text = big ? raw.slice(1) : raw;
    const p = el("p", big ? "big" : "", text);
    box.append(p);
    sayAt = Date.now();
    setTimeout(() => p.classList.add("in"), old ? 750 : 60);
    const stay = 2700 + text.length * 48 + (big ? 2600 : 0);
    sayTimer = setTimeout(said === C.messages.length - 1 ? () => ready("s-messages") : say, stay);
  };
  $("#s-messages").addEventListener("click", (e) => { if (!e.target.closest("button") && Date.now() - sayAt > 1100) say(); });
  enter["s-messages"] = () => { if (said < C.messages.length - 1) sayTimer = setTimeout(say, said < 0 ? 1500 : 600); };
  leave["s-messages"] = () => clearTimeout(sayTimer);

  /* ── 4. stars that join into a heart ── */
  const P = [[50, 24], [73, 8], [93, 30], [77, 60], [50, 86], [23, 60], [7, 30], [27, 8]];
  const curves = ["Q58 8 73 8", "Q90 9 93 30", "Q93 44 77 60", "Q64 73 50 86", "Q36 73 23 60", "Q7 44 7 30", "Q10 9 27 8", "Q42 8 50 24"];
  const heart = $("#heart"), lit = new Set();
  heart.innerHTML = `<svg viewBox="0 0 100 92" aria-hidden="true"><path class="fill" d="M50 24${curves.join("")}Z"/>${P.map((p, i) => `<path class="seg" pathLength="1" d="M${p[0]} ${p[1]}${curves[i]}"/>`).join("")}</svg>`;
  const segs = heart.querySelectorAll(".seg");
  const queue = [...C.inOrder], line8 = {};
  let peek;
  const pointTo = (from) => { // the next unlit star, clockwise, glows brighter
    heart.querySelectorAll(".star").forEach((s) => s.classList.remove("here"));
    for (let k = 0; k < 8; k++) {
      const n = (from + k) % 8;
      if (!lit.has(n)) return heart.querySelectorAll(".star")[n].classList.add("here");
    }
  };
  P.forEach(([x, y], i) => {
    const b = el("button", "star");
    b.style.left = `${x}%`; b.style.top = `${(y / 92) * 100}%`;
    b.style.setProperty("--t", `${-i * 0.7}s`);
    b.setAttribute("aria-label", `Star ${i + 1}`);
    b.innerHTML = `<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-11Q1.600-1.600 11 0Q1.600 1.600 0 11Q-1.600 1.600-11 0Q-1.600-1.600 0-11Z"/></svg>`;
    b.onclick = () => {
      lit.add(i);
      b.classList.add("lit");
      if (line8[i] === undefined) line8[i] = C.inOrder.includes(i) ? queue.shift() : i;
      const words = C.reasons[line8[i]], big = words[0] === "*";
      $("#reason").replaceChildren(el("span", big ? "love" : "", big ? words.slice(1) : words));
      pointTo(i + 1);
      if ($("#ilu").classList.contains("iloveu")) { // tapped again later: show it briefly, then clear
        clearTimeout(peek);
        $("#reason").classList.remove("gone");
        peek = setTimeout(() => $("#reason").classList.add("gone"), 4500);
      }
      segs.forEach((s, k) => s.classList.toggle("lit", lit.has(k) && lit.has((k + 1) % 8)));
      if (lit.size === 8) { if (heart.classList.contains("full")) return;
        heart.classList.add("full");
        setTimeout(() => { $("#ilu").classList.add("iloveu"); $("#reason").classList.add("gone"); }, 3800); // time to read the last line first
        setTimeout(() => ready("s-reasons"), 7000); }
    };
    heart.append(b);
  });
  pointTo(0);

  /* ── 5. sorry, handwritten ── */
  const note = $("#note");
  note.classList.add("ink");
  let t = 0;
  C.sorry.trim().split(/\n\s*\n/).forEach((para) => {
    const p = el("p");
    t = handwrite(p, para, 40, t) + 550;
    note.append(p);
  });
  const from = el("p", "from");
  t = handwrite(from, C.sorryFrom, 110, t);
  note.append(from);
  let writing = 0, began = 0, follow = true;
  const sorry = $("#s-sorry"), words = [...note.querySelectorAll(".w")];
  const finish = () => { clearInterval(writing); writing = 0; note.classList.add("all"); ready("s-sorry"); };
  const followPen = () => {
    const at = performance.now() - began;
    if (at > t + 300) return finish();
    if (!follow) return;
    let w = words[0];
    for (const x of words) { if (+x.dataset.t > at) break; w = x; }
    const over = w.getBoundingClientRect().bottom - H * 0.66;
    if (over > 0) sorry.scrollBy({ top: over + 50, behavior: "smooth" });
  };
  ["touchmove", "wheel"].forEach((e) => sorry.addEventListener(e, () => { follow = false; }, { passive: true }));
  // Scrolled ahead of the pen? Then show the whole letter.
  sorry.addEventListener("scroll", () => {
    if (writing && !follow && sorry.scrollTop + H > sorry.scrollHeight - 60) finish();
  }, { passive: true });
  note.addEventListener("click", () => { if (writing) finish(); });
  enter["s-sorry"] = () => {
    if (note.classList.contains("all") || writing) return;
    if (calm) return finish();
    setTimeout(() => {
      if (screens[current].id !== "s-sorry" || writing) return;
      note.classList.add("write");
      began = performance.now();
      writing = setInterval(followPen, 350);
    }, 1700);
  };
  leave["s-sorry"] = () => { if (writing) finish(); if (voiceOn) voice.pause(); };

  /* ── 6. countdown, always worked out from her phone's clock ── */
  $("#till").textContent = C.countdown;
  $("#now").textContent = C.showNow;
  C.happy.forEach((x) => $("#hny").append(el("span", "", x + " ")));
  $("#last").textContent = C.febIsCertain ? C.lastLineFeb : C.lastLine;
  $("#last-from").textContent = C.lastFrom;
  const born = new Date();
  // Opened in January? Then it is already the new year.
  const target = new Date(born.getFullYear() + (born.getMonth() === 0 ? 0 : 1), 0, 1);
  let clockTimer, shape = 0, stage = "off";
  const tick = () => {
    clearTimeout(clockTimer);
    if (stage !== "wait") return;
    const left = target - Date.now();
    if (left <= 0) return party();
    const s = Math.ceil(left / 1000), d = Math.floor(s / 86400);
    const parts = [[Math.floor(s / 3600) % 24, "hours"], [Math.floor(s / 60) % 60, "minutes"], [s % 60, "seconds"]];
    if (d) parts.unshift([d, "days"]);
    const clock = $("#clock");
    if (shape !== parts.length) {
      shape = parts.length;
      clock.classList.toggle("four", shape === 4);
      clock.replaceChildren(...parts.map(([, name]) => { const w = el("div"); w.append(el("b"), el("span", "", name)); return w; }));
    }
    parts.forEach(([n], i) => { clock.children[i].firstChild.textContent = String(n).padStart(2, "0"); });
    clockTimer = setTimeout(tick, left % 1000 || 1000);
  };

  // Keep the screen on here, where the phone supports it.
  let lock = null;
  const stayAwake = () => {
    if (!navigator.wakeLock || document.hidden || stage === "off" || lock) return;
    navigator.wakeLock.request("screen").then((l) => {
      if (stage === "off") return l.release();
      lock = l;
      l.addEventListener("release", () => { lock = null; });
    }).catch(() => {});
  };
  const onReturn = () => {
    if (document.hidden) { song.pause(); if (voiceOn) voice.pause(); return; }
    if (!music.hidden) playSong();
    tick(); stayAwake();
  };
  document.addEventListener("visibilitychange", onReturn);
  addEventListener("pageshow", () => { tick(); stayAwake(); });

  const later = [];
  const after = (ms, f) => later.push(setTimeout(f, ms));
  const clearShow = () => {
    later.splice(0).forEach(clearTimeout);
    stopFireworks();
    ["#waiting", "#now", "#party", "#quiet", "#again"].forEach((s) => { $(s).hidden = true; });
    $("#hny").classList.remove("gone");
    $("#quiet").classList.remove("said");
    $("#reunion").className = "";
    $("#reunion").innerHTML = "";
  };
  const wait = () => {
    clearShow();
    stage = "wait";
    $("#land").classList.remove("together");
    placeHouses();
    $("#waiting").hidden = $("#now").hidden = false;
    tick(); stayAwake();
  };
  function party() {
    clearTimeout(clockTimer);
    clearShow();
    stage = "party";
    $("#land").classList.add("together");
    placeHouses();
    $("#party").hidden = false;
    startFireworks();
    after(SHOW + 1500, () => { $("#hny").classList.add("gone"); fw.style.opacity = 0; });
    after(SHOW + 3500, quiet);
  }
  function quiet() {
    stage = "quiet";
    stopFireworks();
    $("#party").hidden = true;
    $("#quiet").hidden = false;
    const r = $("#reunion");
    r.innerHTML = window.REUNION;
    r.className = calm ? "met" : "go";
    after(calm ? 0 : 3400, () => { r.className = "met"; });
    after(calm ? 0 : 5200, () => $("#quiet").classList.add("said"));
    after(calm ? 0 : 9500, () => {
      const early = target > Date.now();
      $("#again").textContent = early ? "back to the countdown" : "fireworks again";
      $("#again").onclick = early ? wait : party;
      $("#again").hidden = false;
    });
  }
  $("#now").onclick = (e) => { e.stopPropagation(); party(); };
  enter["s-midnight"] = wait;
  leave["s-midnight"] = () => {
    stage = "off";
    clearTimeout(clockTimer);
    clearShow();
    $("#land").classList.remove("together");
    placeHouses();
    if (lock) lock.release().catch(() => {});
  };

  /* ── fireworks: glowing heads, long trails ── */
  const SHOW = calm ? 5000 : 6500; // rockets stop here; the hug scene starts 3.5s later
  const fw = $("#fireworks"), fx = fw.getContext("2d");
  const HUES = [[255, 196, 110], [255, 150, 110], [255, 120, 130], [255, 226, 170], [240, 150, 190], [255, 178, 80]];
  const glow = HUES.map((c) => {
    const s = document.createElement("canvas"), x = s.getContext("2d");
    s.width = s.height = 64;
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,236,200,.95)");
    gr.addColorStop(0.12, `rgba(${c},.75)`);
    gr.addColorStop(0.36, `rgba(${c},.13)`);
    gr.addColorStop(1, `rgba(${c},0)`);
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    return s;
  });
  let rockets = [], sparks = [], raf = 0, last = 0, t0 = 0, nextUp = 0, load = 1, slow = 16, fade = 0;
  const launch = (x = rand(W * 0.14, W * 0.86), y = rand(H * 0.1, H * 0.27), kind) =>
    rockets.push({ x0: x + rand(-30, 30), x1: x, y0: H - 150, y1: y, t: 0, d: rand(1, 1.3), h: (Math.random() * 6) | 0, kind: kind || ["round", "round", "willow", "double", "heart"][(Math.random() * 5) | 0] });
  const burst = ({ x1: x, y1: y, h, kind }) => {
    const size = Math.min(W, 620) * rand(0.62, 0.86), n = Math.round((kind === "willow" ? 56 : 76) * load);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rand(-0.06, 0.06);
      let vx = Math.cos(a), vy = Math.sin(a), v = size * rand(0.86, 1.04), hue = h, life = rand(1.7, 2.5), grav = 55;
      if (kind === "heart") {
        vx = (16 * Math.sin(a) ** 3) / 17;
        vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 17;
        v = size; hue = 2; grav = 28;
      } else if (kind === "willow") { v = size * Math.sqrt(Math.random()); hue = 5; life = rand(2.4, 3.4); grav = 85; }
      else if (kind === "double") { if (i % 2) { v *= 0.5; hue = (h + 3) % 6; } }
      else v = size * Math.sqrt(rand(0.08, 1));
      sparks.push({ x, y, vx: vx * v, vy: vy * v, a: 0, life, h: hue, s: rand(9, 14), grav });
    }
  };
  const dot = (h, x, y, s, a) => { fx.globalAlpha = a; fx.drawImage(glow[h], x - s / 2, y - s / 2, s, s); };
  const frame = (now) => {
    const gap = now - last, dt = Math.min(gap / 1000, 0.05);
    last = now;
    // Older phone? Quietly use fewer sparks.
    slow = slow * 0.95 + Math.min(gap, 100) * 0.05;
    if (slow > 26 && load > 0.45) { load -= 0.1; slow = 18; }
    // Fade the trails in a few bigger steps: tiny ones leave smudges behind.
    fade += dt;
    if (fade > 0.05) {
      fx.globalCompositeOperation = "destination-out";
      fx.globalAlpha = 1 - Math.exp(-6 * fade);
      fx.fillRect(0, 0, W, H);
      fade = 0;
    }
    fx.globalCompositeOperation = "lighter";
    const time = now - t0;
    if (time < SHOW && now > nextUp) {
      launch();
      const finale = time > SHOW - 3000;
      if (finale) launch();
      nextUp = now + (finale ? rand(380, 620) : rand(700, 1200));
    }
    rockets = rockets.filter((r) => {
      r.t += dt / r.d;
      if (r.t >= 1) { burst(r); return false; }
      const e = 1 - (1 - r.t) ** 2.2;
      dot(r.h, r.x0 + (r.x1 - r.x0) * e, r.y0 + (r.y1 - r.y0) * e, 15, 0.9);
      return true;
    });
    const drag = Math.exp(-2.1 * dt);
    sparks = sparks.filter((p) => {
      p.a += dt;
      const k = p.a / p.life;
      if (k >= 1) return false;
      p.vx *= drag; p.vy = p.vy * drag + p.grav * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      dot(p.h, p.x, p.y, p.s * (1 - k * 0.45), Math.min(1, 0.3 + k * 4) * (1 - k * k) * (k > 0.6 ? rand(0.45, 1) : 0.9));
      return true;
    });
    raf = requestAnimationFrame(frame);
  };
  function startFireworks() {
    fw.style.opacity = 1;
    if (calm) {
      [[0.25, 0.17, 0], [0.76, 0.14, 2], [0.5, 0.3, 3]].forEach(([x, y, h]) => {
        for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, r = i % 2 ? 62 : 38; dot(h, x * W + Math.cos(a) * r, y * H + Math.sin(a) * r, 14, 0.9); }
      });
      return;
    }
    t0 = last = performance.now();
    nextUp = t0 + 1100;
    launch(W * 0.3, H * 0.2, "round");
    launch(W * 0.72, H * 0.14, "willow");
    raf = requestAnimationFrame(frame);
  }
  function stopFireworks() {
    cancelAnimationFrame(raf);
    rockets = []; sparks = [];
    fx.globalCompositeOperation = "source-over";
    fx.globalAlpha = 1;
    fx.clearRect(0, 0, W, H);
  }
  $("#s-midnight").addEventListener("click", (e) => {
    if (stage === "party" && !calm && rockets.length < 5 && !e.target.closest("button")) launch(e.clientX, Math.min(e.clientY, H * 0.55));
  });

  /* ── sky ── */
  const drawSky = () => {
    W = innerWidth; H = innerHeight;
    root.style.setProperty("--h", `${H}px`);
    const st = $("#stars"), c = st.getContext("2d"), hi = Math.min(devicePixelRatio || 1, 2), lo = Math.min(hi, 1.5);
    st.width = W * hi; st.height = H * hi; c.setTransform(hi, 0, 0, hi, 0, 0);
    fw.width = W * lo; fw.height = H * lo; fx.setTransform(lo, 0, 0, lo, 0, 0);
    c.fillStyle = "#fff0d6";
    let seed = 27;
    const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 150; i++) {
      const y = r() ** 1.4 * H * 0.7;
      c.globalAlpha = (0.15 + r() * 0.6) * (1 - y / H);
      c.beginPath(); c.arc(r() * W, y, 0.4 + r() * 0.9, 0, 7); c.fill();
    }
    placeHouses();
  };
  addEventListener("resize", drawSky);
  drawSky();
  for (let i = 0; i < 9; i++) {
    const s = el("i");
    s.style.cssText = `left:${rand(3, 97)}%;top:${rand(3, 48)}%;animation-delay:${-rand(0, 4)}s;animation-duration:${rand(4, 8)}s`;
    $("#twinkles").append(s);
  }
  history.replaceState({ i: 0 }, "");
  show(0);
})();
