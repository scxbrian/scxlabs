/* ===== SETTINGS: edit these ===== */
const CONTACT_EMAIL = "hello@scxlabs.co.ke";
/* To receive form messages without opening the visitor's email app, paste a form
   endpoint here (Formspree, Web3Forms, or your own API). Leave "" to use email. */
const FORM_ENDPOINT = "";

/* Mobile menu */
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", e => {
  if (e.target.closest("a")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
});

/* Hero showcase tabs */
const tabs = document.querySelectorAll(".tab");
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(t => { t.classList.remove("is-on"); t.setAttribute("aria-selected", "false"); });
  document.querySelectorAll(".shot").forEach(s => s.classList.remove("is-on"));
  tab.classList.add("is-on");
  tab.setAttribute("aria-selected", "true");
  document.getElementById(tab.dataset.tab).classList.add("is-on");
}));

/* Inquiry modal */
const modal = document.getElementById("modal");
const form = document.getElementById("inquiry");
const msg = document.getElementById("form-msg");
let lastFocus = null;

function openModal() {
  lastFocus = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  form.elements.name.focus();
}
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
document.querySelectorAll("[data-open-modal]").forEach(b => b.addEventListener("click", e => { e.preventDefault(); menu.classList.remove("open"); openModal(); }));
document.querySelectorAll("[data-close-modal]").forEach(b => b.addEventListener("click", closeModal));
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

form.addEventListener("submit", async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  msg.className = "msg";
  if (!data.name.trim() || !data.contact.trim() || !data.message.trim()) {
    msg.textContent = "Please fill in all three fields.";
    msg.classList.add("err");
    return;
  }
  if (FORM_ENDPOINT) {
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      msg.textContent = "Thanks, we have your message and will reply soon.";
      msg.classList.add("ok");
      form.reset();
    } catch {
      msg.textContent = "Could not send. Please email " + CONTACT_EMAIL + " instead.";
      msg.classList.add("err");
    }
  } else {
    const body = `Name: ${data.name}\nContact: ${data.contact}\n\n${data.message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Project enquiry from " + data.name)}&body=${encodeURIComponent(body)}`;
    msg.textContent = "Opening your email app. If nothing opens, write to " + CONTACT_EMAIL + ".";
    msg.classList.add("ok");
  }
});
