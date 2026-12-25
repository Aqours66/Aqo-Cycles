/* Northwind Cycles: shared script. Each page only runs the part it needs. */
const BIKES = [
  { name: "Ridge 29", img: "images/ridge.webp", type: "Mountain", price: 2490, gears: 21, note: "Front suspension, 29-inch wheels", color: "#0f6b5c" },
  { name: "Trailhead", img: "images/trail.webp", type: "Mountain", price: 3890, gears: 24, note: "Hydraulic disc brakes", color: "#2b4f3a" },
  { name: "Tarmac Lite", img: "images/tarmac.webp", type: "Road", price: 3200, gears: 16, note: "Aluminium frame, drop bars", color: "#c2410c" },
  { name: "Sprint Pro", img: "images/sprint.webp", type: "Road", price: 4190, gears: 22, note: "Carbon fork, light wheels", color: "#9a3412" },
  { name: "Commuter 7", img: "images/commuter.webp", type: "City", price: 1290, gears: 7, note: "Mudguards, rack and lights", color: "#1d4e89" },
  { name: "Kopitiam Step", img: "images/kopitiam.webp", type: "City", price: 899, gears: 1, note: "Step-through, chain guard", color: "#6b5b95" },
  { name: "Fold 20", img: "images/fold20.webp", type: "Folding", price: 1750, gears: 6, note: "Folds in 15 seconds", color: "#b45309" },
  { name: "Fold Mini", img: "images/foldmini.webp", type: "Folding", price: 1190, gears: 3, note: "Light, fits under a desk", color: "#0e7490" },
];
const SERVICES = [
  ["Puncture repair", 15], ["Brake and gear adjustment", 40], ["Wheel truing", 35],
  ["Basic tune-up", 60], ["Full service", 150],
];
const $ = (id) => document.getElementById(id);
const rm = (n) => "RM" + n.toLocaleString("en-MY");

const SPEC = {
  Road: { frame: "Aluminium", brakes: "Rim brakes", tyres: "Slim, 28 mm", ride: "Fast roads and long distances" },
  Mountain: { frame: "Aluminium", brakes: "Disc brakes", tyres: "Wide, knobbly", ride: "Trails, hills and rough roads" },
  City: { frame: "Steel", brakes: "Rim brakes", tyres: "Medium, puncture-resistant", ride: "Daily commuting and short trips" },
  Folding: { frame: "Aluminium", brakes: "Rim brakes", tyres: "Small, 20 inch", ride: "Mixed trips with buses, trains and lifts" },
};

/* One wheel: tyre, rim, spokes and hub */
function wheel(x, y, r, tyre) {
  let spokes = "";
  for (let a = 0; a < 8; a++) {
    const t = (a * Math.PI) / 4;
    spokes += `M${x} ${y}L${(x + Math.cos(t) * (r - 2)).toFixed(1)} ${(y + Math.sin(t) * (r - 2)).toFixed(1)}`;
  }
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#1d2428" stroke-width="${tyre}"/>` +
         `<circle cx="${x}" cy="${y}" r="${r - tyre / 2}" fill="none" stroke="#9aa5ab" stroke-width="1"/>` +
         `<path d="${spokes}" stroke="#9aa5ab" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="2.5" fill="#1d2428"/>`;
}

/* A drawing that matches the bike type: road, mountain, city or folding */
function bikeSVG(type, c) {
  const f = `fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
  const dark = `fill="none" stroke="#1d2428" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
  let art = "";
  if (type === "Road") {
    art = wheel(55, 76, 24, 2.5) + wheel(150, 76, 24, 2.5) +
      `<path ${f} d="M55 76L86 42L136 44L98 76ZM86 42L98 76M136 44L150 76"/>` +
      `<path ${dark} d="M78 38H94M136 44L141 34M141 34H150Q158 34 158 42Q158 50 150 50"/>`;
  } else if (type === "Mountain") {
    art = wheel(52, 76, 26, 5) + wheel(152, 76, 26, 5) +
      `<path ${f} d="M52 76L84 44L134 40L98 76ZM84 44L98 76M134 40L98 76"/>` +
      `<path d="M134 40L151 76M139 40L156 76" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<path d="M140 52L147 66" stroke="#1d2428" stroke-width="5" stroke-linecap="round"/>` +
      `<path ${dark} d="M76 40H92M126 33H144"/>`;
  } else if (type === "City") {
    art = wheel(55, 76, 24, 3.5) + wheel(150, 76, 24, 3.5) +
      `<path d="M31 76A24 24 0 0 1 79 76M126 76A24 24 0 0 1 174 76" transform="translate(0 -4)" fill="none" stroke="${c}" stroke-width="2.5" opacity=".7"/>` +
      `<path ${f} d="M55 76L100 76M134 42Q122 76 100 76M92 46L100 76M92 52L55 76M134 42L150 76"/>` +
      `<path ${dark} d="M84 42H100M134 42L130 28M120 26H142M44 52H76"/>` +
      `<path d="M141 36h22v14h-22z" fill="${c}" opacity=".25" stroke="${c}" stroke-width="2"/>`;
  } else {
    art = wheel(62, 88, 17, 3.5) + wheel(140, 88, 17, 3.5) +
      `<path ${f} d="M62 88L88 60L94 88ZM88 60L126 62M126 62L140 88M94 88L108 61"/>` +
      `<circle cx="108" cy="61" r="3.5" fill="${c}"/>` +
      `<path ${dark} d="M88 60L84 30M76 28H92M126 62L122 24M114 22H130"/>`;
  }
  return `<svg viewBox="0 0 200 110" role="img" aria-label="${type} bike illustration"><rect width="200" height="110" fill="${c}" opacity=".14"/>` +
         `<ellipse cx="100" cy="104" rx="70" ry="3" fill="#14191c" opacity=".12"/>${art}</svg>`;
}

function bikeCard(b, i = 0) {
  return `<button type="button" class="bike" data-n="${b.name}" style="--i:${i}"><img src="${b.img}" alt="${b.name}" loading="lazy"><div><span class="tag">${b.type}</span><h3>${b.name}</h3><p>${b.note} · ${b.gears} gear${b.gears > 1 ? "s" : ""}</p><b>${rm(b.price)}</b></div></button>`;
}

/* Bike details pop-up */
const dlg = document.createElement("dialog");
dlg.id = "bikeDlg";
dlg.setAttribute("aria-label", "Bike details");
document.body.appendChild(dlg);
document.addEventListener("click", (e) => {
  if (e.target === dlg) { dlg.close(); return; }
  const card = e.target.closest(".bike[data-n]");
  if (!card) return;
  const b = BIKES.find((x) => x.name === card.dataset.n), sp = SPEC[b.type];
  dlg.innerHTML = `<form method="dialog"><button class="x" aria-label="Close">&times;</button></form><img src="${b.img}" alt="${b.name}" loading="lazy">
    <div class="dbody"><span class="tag">${b.type}</span><h2>${b.name}</h2><p>${b.note}</p>
    <dl class="specs"><dt>Price</dt><dd>${rm(b.price)}</dd><dt>Gears</dt><dd>${b.gears}</dd><dt>Frame</dt><dd>${sp.frame}</dd><dt>Brakes</dt><dd>${sp.brakes}</dd><dt>Tyres</dt><dd>${sp.tyres}</dd><dt>Best for</dt><dd>${sp.ride}</dd></dl>
    <a class="btn" href="contact.html?bike=${encodeURIComponent(b.name)}" style="margin:0">Ask about this bike</a></div>`;
  dlg.showModal();
});

/* Home: three featured bikes */
if ($("featured")) {
  $("featured").innerHTML = [BIKES[0], BIKES[2], BIKES[4]].map(bikeCard).join("");
}

/* Bikes page: type filter, price cap and sort */
if ($("bikes")) {
  let type = "All";
  const types = ["All", ...new Set(BIKES.map((b) => b.type))];
  const max = Math.max(...BIKES.map((b) => b.price));
  $("chips").innerHTML = types.map((t) => `<button type="button" data-t="${t}" aria-pressed="${t === type}">${t}</button>`).join("");
  $("cap").max = max; $("cap").value = max;
  function render() {
    const cap = +$("cap").value, sort = $("sort").value;
    $("capv").textContent = rm(cap);
    const list = BIKES.filter((b) => (type === "All" || b.type === type) && b.price <= cap)
      .sort((a, b) => sort === "high" ? b.price - a.price : sort === "name" ? a.name.localeCompare(b.name) : a.price - b.price);
    $("bikes").innerHTML = list.map(bikeCard).join("") || "<p>No bikes match. Try a higher price.</p>";
    $("count").textContent = list.length + " bike" + (list.length === 1 ? "" : "s");
    document.querySelectorAll("#chips button").forEach((x) => x.setAttribute("aria-pressed", x.dataset.t === type));
  }
  $("chips").addEventListener("click", (e) => { if (e.target.dataset.t) { type = e.target.dataset.t; render(); } });
  $("cap").addEventListener("input", render);
  $("sort").addEventListener("change", render);
  render();
}

/* Service page: price table and booking form */
if ($("prices")) {
  $("prices").innerHTML = SERVICES.map((s) => `<tr><td>${s[0]}</td><td>${rm(s[1])}</td></tr>`).join("");
  $("service").innerHTML = SERVICES.map((s, i) => `<option value="${i}">${s[0]} (${rm(s[1])})</option>`).join("");
  const today = new Date().toISOString().slice(0, 10);
  $("date").min = today;
  const KEY = "nw-bookings";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (err) { return []; } };
  const save = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (err) {} };
  function renderMine() {
    const list = load();
    $("mine").innerHTML = list.length
      ? `<h3>Your requests</h3><ul class="mine">${list.map((x, i) => `<li><span><b>${x.service}</b><br>${x.date}</span><button type="button" data-d="${i}">Cancel</button></li>`).join("")}</ul>`
      : "";
  }
  $("mine").addEventListener("click", (e) => {
    if (e.target.dataset.d === undefined) return;
    const list = load();
    list.splice(+e.target.dataset.d, 1);
    save(list);
    renderMine();
  });
  renderMine();
  const form = $("book");
  const rules = {
    name: (v) => v.trim().length < 2 ? "Enter your name." : "",
    phone: (v) => !/^\+?[0-9\s-]{8,15}$/.test(v.trim()) ? "Enter a phone number, e.g. 012-345 6789." : "",
    date: (v) => !v ? "Pick a date." : v < today ? "Pick today or a later date." : new Date(v).getDay() === 0 ? "We are closed on Sundays." : "",
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    Object.keys(rules).forEach((k) => {
      const msg = rules[k](form[k].value);
      $("e-" + k).textContent = msg;
      form[k].setAttribute("aria-invalid", !!msg);
      if (msg) ok = false;
    });
    if (!ok) return;
    const s = SERVICES[+form.service.value];
    $("done").hidden = false;
    $("done").innerHTML = `<b>Request sent.</b><br>${form.name.value.trim()}, we will call ${form.phone.value.trim()} to confirm your ${s[0].toLowerCase()} on ${form.date.value}. Estimated price: ${rm(s[1])}.`;
    const list = load();
    list.push({ service: s[0], date: form.date.value });
    save(list);
    renderMine();
    form.reset();
  });
}


/* Rentals page: rates, price calculator and route ideas */
const RATES = { City: [10, 25, 40, 180], Folding: [12, 30, 48, 210], Mountain: [15, 40, 65, 300], Road: [18, 50, 80, 360] };
const DURATIONS = ["2 hours", "Half day", "Full day", "1 week"];
const DEPOSIT = 50;
const ROUTES = [
  { name: "Waterfront loop", level: "Easy", km: 12, text: "A flat ride along the coast with plenty of places to stop." },
  { name: "Tebrau trail", level: "Moderate", km: 18, text: "Quiet roads with a few gentle hills. Best on a mountain or road bike." },
  { name: "Pulai river ride", level: "Moderate", km: 25, text: "A longer ride with shade along the river. Bring water." },
];
if ($("rates")) {
  const types = Object.keys(RATES);
  $("ratehead").innerHTML = `<tr><th scope="col">Bike</th>${DURATIONS.map((d) => `<th scope="col">${d}</th>`).join("")}</tr>`;
  $("rates").innerHTML = types.map((t) => `<tr><td>${t}</td>${RATES[t].map((p) => `<td>${rm(p)}</td>`).join("")}</tr>`).join("");
  $("rtype").innerHTML = types.map((t) => `<option>${t}</option>`).join("");
  $("rdur").innerHTML = DURATIONS.map((d, i) => `<option value="${i}">${d}</option>`).join("");
  const calc = () => {
    const qty = Math.min(Math.max(parseInt($("rqty").value, 10) || 1, 1), 6);
    $("rtotal").textContent = rm(RATES[$("rtype").value][+$("rdur").value] * qty);
    $("rdeposit").textContent = rm(DEPOSIT * qty);
  };
  ["rtype", "rdur", "rqty"].forEach((id) => $(id).addEventListener("input", calc));
  calc();
  $("routes").innerHTML = ROUTES.map((r) => `<div class="box"><span class="tag">${r.level}</span><h3>${r.name}</h3><p>${r.km} km. ${r.text}</p></div>`).join("");
}

/* Tips page: topic filter */
const TIPS = [
  { cat: "Maintenance", title: "Check your tyres every week", text: "Press the tyre with your thumb, and pump to the number printed on the tyre wall. Soft tyres cause most punctures." },
  { cat: "Maintenance", title: "Oil the chain, then wipe it", text: "A dry chain is noisy and wears fast. Add a little oil, turn the pedals, and wipe off the extra." },
  { cat: "Maintenance", title: "Know when brake pads are worn", text: "If the lever pulls close to the handlebar, or you hear metal, get the pads checked before your next ride." },
  { cat: "Safety", title: "Use lights when it is dim", text: "A white light in front and a red one behind make you much easier to see at dusk and in rain." },
  { cat: "Safety", title: "Wear a helmet that fits", text: "It should sit level on your forehead, with the strap snug. Replace it after any hard fall." },
  { cat: "Safety", title: "Leave space beside parked cars", text: "Ride about a door's width away, so you are clear if someone opens a door." },
  { cat: "Commuting", title: "Carry a spare tube and a pump", text: "Fixing a puncture on the road takes minutes when you have both. We can show you how." },
  { cat: "Commuting", title: "Lock the frame and the back wheel", text: "Use a good lock through the frame and rear wheel, and attach it to something fixed." },
];
if ($("tips")) {
  let topic = "All";
  const topics = ["All", ...new Set(TIPS.map((t) => t.cat))];
  $("tchips").innerHTML = topics.map((t) => `<button type="button" data-t="${t}" aria-pressed="${t === topic}">${t}</button>`).join("");
  const draw = () => {
    $("tips").innerHTML = TIPS.filter((t) => topic === "All" || t.cat === topic)
      .map((t, i) => `<article class="tip" style="--i:${i}"><span>${t.cat}</span><h3>${t.title}</h3><p>${t.text}</p></article>`).join("");
    document.querySelectorAll("#tchips button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.t === topic));
  };
  $("tchips").addEventListener("click", (e) => { if (e.target.dataset.t) { topic = e.target.dataset.t; draw(); } });
  draw();
}

/* Contact page: message form, with the bike name filled in from a bike's "Ask" button */
if ($("msg")) {
  const bike = new URLSearchParams(location.search).get("bike");
  if (bike) $("message").value = `Hi, I'm interested in the ${bike}. Is it in stock?`;
  const form = $("msg");
  const rules = {
    cname: (v) => v.trim().length < 2 ? "Enter your name." : "",
    email: (v) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "Enter an email address, e.g. name@example.com." : "",
    message: (v) => v.trim().length < 10 ? "Write at least a short sentence." : "",
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    Object.keys(rules).forEach((k) => {
      const msg = rules[k](form[k].value);
      $("e-" + k).textContent = msg;
      form[k].setAttribute("aria-invalid", !!msg);
      if (msg) ok = false;
    });
    if (!ok) return;
    $("sent").hidden = false;
    $("sent").innerHTML = `<b>Message sent.</b><br>Thanks ${form.cname.value.trim()}, we will reply to ${form.email.value.trim()} within one working day.`;
    form.reset();
  });
}

/* Scroll reveal: blocks fade up as they come into view (skipped when the visitor prefers less motion) */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");
  const items = document.querySelectorAll("main section h1, main section h2, main .sub, main .box, main table, main details, .bar");
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      seen.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => {
    el.setAttribute("data-r", "");
    el.style.setProperty("--d", ([...el.parentNode.children].indexOf(el) % 3) * 0.08 + "s");
    seen.observe(el);
  });
})();
