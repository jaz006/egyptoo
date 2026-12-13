// Contact modal: validation, Escape, focus trap, focus return.
export function initModal() {
  const backdrop = document.getElementById("contact-modal");
  const opener = document.getElementById("contact-open");
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (!backdrop || !opener || !form || !status) return;


  
  console.log("All modal elements found");


 const closeBtn = backdrop.querySelector(".modal-close");



  if (!closeBtn) return;

  const focusable = () => backdrop.querySelectorAll("button,input,textarea,[href]");

  const open = () => {
    backdrop.classList.add("open");
    form.querySelector("input")?.focus();
  };

  const close = () => {
    backdrop.classList.remove("open");
    opener.focus();
  };

  opener.addEventListener("click", open);
  closeBtn.addEventListener("click", close);

  backdrop.addEventListener("click", e => {
    if (e.target === backdrop) close();
  });

  document.addEventListener("keydown", e => {
    if (!backdrop.classList.contains("open")) return;

    if (e.key === "Escape") close();

    if (e.key === "Tab") {
      const f = focusable();
      const first = f[0];
      const last = f[f.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  const rules = {
    name: v => v.trim() ? "" : "Please enter your full name.",
    email: v => !v.trim() ? "Please enter your email." : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address.",
    subject: v => v.trim() ? "" : "Please enter a subject.",
    message: v => v.trim().length >= 10 ? "" : "Message must be at least 10 characters."
  };
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    for (const [id, rule] of Object.entries(rules)) {
      const msg = rule(form.elements[id].value);
      form.querySelector(`#${id}-error`).textContent = msg;
      form.elements[id].setAttribute("aria-invalid", String(!!msg));
      if (msg) ok = false;
    }
    status.textContent = ok ? "Thank you! Your message passed validation. (This demo site does not send real email.)" : "";
    status.className = ok ? "success" : "";
    if (ok) form.reset();
  });
}
