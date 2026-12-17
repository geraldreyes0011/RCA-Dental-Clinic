const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Clinic calendar. Add closed dates here as YYYY-MM-DD. */
const CLOSED = ["2026-12-24", "2026-12-25", "2026-12-31", "2027-01-01"];
const NOTICE_ENDS = "2027-01-01";

const manila = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Manila" }));
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const today = iso(manila);

if (today <= NOTICE_ENDS) {
  $("#holiday").hidden = false;
  $("#holiday-hours").hidden = false;
}
$("#year").textContent = manila.getFullYear();

/* Open or closed right now, in clinic time */
{
  const day = manila.getDay(), hour = manila.getHours();
  const works = day !== 0 && !CLOSED.includes(today);
  if (works && hour >= 10 && hour < 18) {
    $("#open-now").textContent = "Open now until 6 PM";
    $("#open-sub").textContent = "Monday to Saturday";
  } else if (works && hour < 10) {
    $("#open-now").textContent = "Opens today at 10 AM";
    $("#open-sub").textContent = "Monday to Saturday";
  }
}

/* Menu */
const menuBtn = $(".menu-btn"), header = $(".site-header");
const setMenu = open => {
  header.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};
menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("open")));
$$("#menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && header.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
});
document.addEventListener("click", e => { if (!header.contains(e.target)) setMenu(false); });

/* Current section in the navigation */
const links = new Map($$("#menu a").map(a => [a.hash.slice(1), a]));
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  links.forEach(a => a.removeAttribute("aria-current"));
  const key = e.target.classList.contains("hero") ? "top" : e.target.id;
  links.get(key)?.setAttribute("aria-current", "true");
}), { rootMargin: "-35% 0px -60% 0px" });
$$("main > section").forEach(s => spy.observe(s));

/* Services fold into groups on phones and stay open on larger screens */
const groups = $$(".svc-groups details"), phone = matchMedia("(max-width: 720px)");
const fold = () => groups.forEach((d, i) => { d.open = !phone.matches || i === 0; });
fold();
phone.addEventListener("change", fold);
groups.forEach(d => $("summary", d).addEventListener("click", e => { if (!phone.matches) e.preventDefault(); }));
const setTabs = () => groups.forEach(d => { $("summary", d).tabIndex = phone.matches ? 0 : -1; });
setTabs();
phone.addEventListener("change", setTabs);

/* Any link with a service name fills in the form */
$$("[data-service]").forEach(a => a.addEventListener("click", () => { $("#f-service").value = a.dataset.service; }));

/* Before and after */
const compare = $(".compare"), range = $(".compare input");
range.addEventListener("input", () => compare.style.setProperty("--at", `${range.value}%`));
$$(".case-tabs button").forEach(b => b.addEventListener("click", () => {
  $$(".case-tabs button").forEach(x => x.setAttribute("aria-pressed", x === b));
  for (const side of ["before", "after"]) {
    const img = $(`#case-${side}`);
    img.src = `assets/img/case-${b.dataset.case}-${side}.webp`;
    img.alt = `${side === "before" ? "Before" : "After"} treatment: ${b.dataset.note}`;
  }
  $("#case-note").textContent = b.dataset.note;
  range.value = 50;
  compare.style.setProperty("--at", "50%");
}));

/* Gallery viewer */
const viewer = $("#viewer"), shots = $$(".gallery img");
let at = 0;
const show = i => {
  at = (i + shots.length) % shots.length;
  $("img", viewer).src = shots[at].src;
  $("img", viewer).alt = shots[at].alt;
  $("p", viewer).textContent = shots[at].alt;
};
$$(".gallery button").forEach((b, i) => b.addEventListener("click", () => { show(i); viewer.showModal(); }));
$$("[data-step]", viewer).forEach(b => b.addEventListener("click", () => show(at + Number(b.dataset.step))));
$("[data-close]", viewer).addEventListener("click", () => viewer.close());
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") show(at + 1);
  if (e.key === "ArrowLeft") show(at - 1);
});

/* Booking request. Nothing is stored: it opens the visitor's own app with the message ready. */
const form = $("#book-form"), status = $("#form-status");
form.date.min = today;
const checks = {
  name: v => v.trim() ? "" : "Please enter your name.",
  phone: v => /^(\+?63|0)9\d{9}$/.test(v.replace(/[\s().-]/g, "")) ? "" : "Please enter a mobile number like 0917 123 4567.",
  date: v => !v ? "Please choose a date."
    : v < today ? "Please choose today or a later date."
    : CLOSED.includes(v) ? "The clinic is closed that day. Please choose another date." : ""
};
const check = name => {
  const input = form.elements[name], msg = checks[name](input.value);
  const err = $(`#e-${name}`);
  err.textContent = msg;
  input.setAttribute("aria-invalid", Boolean(msg));
  input.setAttribute("aria-describedby", err.id);
  return !msg;
};
Object.keys(checks).forEach(n => form.elements[n].addEventListener("change", () => check(n)));

form.addEventListener("submit", async e => {
  e.preventDefault();
  const bad = Object.keys(checks).filter(n => !check(n));
  if (bad.length) { form.elements[bad[0]].focus(); return; }
  const f = form.elements, date = new Date(`${f.date.value}T00:00`);
  const lines = [
    "Hi RCA Dental Clinic, I would like to book an appointment.",
    `Name: ${f.name.value.trim()}`,
    `Mobile: ${f.phone.value.trim()}`,
    `Service: ${f.service.value}`,
    `Date: ${date.toLocaleDateString("en-PH", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}`,
    `Time: ${f.time.value}`
  ];
  if (f.note.value.trim()) lines.push(`Note: ${f.note.value.trim()}`);
  const text = lines.join("\n"), body = encodeURIComponent(text);
  const way = e.submitter?.value || "messenger";
  const sunday = date.getDay() === 0 ? " Sundays are by appointment, so please wait for our reply before coming in." : "";

  if (way === "sms") {
    location.href = `sms:+639171695409?&body=${body}`;
    status.textContent = `Your text message is ready. Press send to finish.${sunday}`;
  } else if (way === "email") {
    location.href = `mailto:rcadentalclinic@gmail.com?subject=${encodeURIComponent("Appointment request")}&body=${body}`;
    status.textContent = `Your email is ready. Press send to finish.${sunday}`;
  } else {
    const tab = window.open("", "_blank");
    let copied = true;
    try { await navigator.clipboard.writeText(text); } catch { copied = false; }
    const url = `https://m.me/rcadentalclinic?text=${body}`;
    if (tab) { tab.opener = null; tab.location = url; } else location.href = url;
    status.textContent = (copied
      ? "Messenger is opening. If the message box is empty, paste: your request is already copied."
      : "Messenger is opening. If the message box is empty, please type your preferred service and date.") + sunday;
  }
});
