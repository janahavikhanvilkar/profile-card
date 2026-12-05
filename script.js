const lightBtn = document.getElementById("lightBtn");
const darkBtn = document.getElementById("darkBtn");
const profileCard = document.getElementById("profileCard");
const bgSpotlight = document.getElementById("bgSpotlight");
const avatarTrigger = document.getElementById("avatarTrigger");
const sparkleLayer = document.getElementById("sparkleLayer");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const typedRoleEl = document.getElementById("typedRole");
const localTimeEl = document.getElementById("localTime");
const toastEl = document.getElementById("toast");

const THEME_STORAGE_KEY = "profile_card_theme";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

function updateThemeUI(isLight) {
  document.body.classList.toggle("light-mode", isLight);
  if (lightBtn && darkBtn) {
    lightBtn.classList.toggle("active", isLight);
    darkBtn.classList.toggle("active", !isLight);
    lightBtn.setAttribute("aria-pressed", String(isLight));
    darkBtn.setAttribute("aria-pressed", String(!isLight));
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
  }
}

function setLight() {
  updateThemeUI(true);
  saveTheme("light");
}

function setDark() {
  updateThemeUI(false);
  saveTheme("dark");
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    saved = null;
  }

  if (saved === "light") {
    updateThemeUI(true);
  } else {
    updateThemeUI(false);
  }
}


function updateLocalTime() {
  if (!localTimeEl) return;
  const now = new Date();
  const formatted = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  localTimeEl.textContent = formatted;
}


function initRoleRotator() {
  if (!typedRoleEl || prefersReducedMotion) return;

  const roles = [
    "Frontend Developer",
    "MERN Stack Builder",
    "UI & Motion Explorer",
  ];
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = false;

  function tick() {
    const current = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      typedRoleEl.textContent = current.slice(0, charIndex);
    } else {
      charIndex += 1;
      typedRoleEl.textContent = current.slice(0, charIndex);
    }

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      delay = 1900;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 360;
    }

    setTimeout(tick, delay);
  }

  setTimeout(tick, 1800);
}


function initInteractiveSurface() {
  if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) {
    return;
  }

  document.addEventListener("pointermove", (event) => {
    if (bgSpotlight) {
      const xPct = (event.clientX / window.innerWidth) * 100;
      const yPct = (event.clientY / window.innerHeight) * 100;
      bgSpotlight.style.setProperty("--spot-x", `${xPct}%`);
      bgSpotlight.style.setProperty("--spot-y", `${yPct}%`);
    }
  });

  if (!profileCard) return;

  profileCard.addEventListener("pointermove", (event) => {
    const rect = profileCard.getBoundingClientRect();
    const relX = event.clientX - rect.left;
    const relY = event.clientY - rect.top;

    const tiltY = ((relX / rect.width) - 0.5) * 9;
    const tiltX = (0.5 - (relY / rect.height)) * 9;

    profileCard.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    profileCard.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    profileCard.style.setProperty("--mouse-x", `${relX.toFixed(1)}px`);
    profileCard.style.setProperty("--mouse-y", `${relY.toFixed(1)}px`);
  });

  profileCard.addEventListener("pointerleave", () => {
    profileCard.style.setProperty("--tilt-x", "0deg");
    profileCard.style.setProperty("--tilt-y", "0deg");
  });
}


function initAvatarEasterEgg() {
  if (!avatarTrigger || !sparkleLayer) return;

  avatarTrigger.addEventListener("click", () => {
    avatarTrigger.classList.remove("pop");
    void avatarTrigger.offsetWidth;
    avatarTrigger.classList.add("pop");

    const isLight = document.body.classList.contains("light-mode");
    const symbols = isLight ? ["♪", "♫", "★", "✨"] : ["✦", "★", "✨", "✧"];

    if (!prefersReducedMotion) {
      for (let i = 0; i < 7; i += 1) {
        const spark = document.createElement("span");
        spark.className = "sparkle";
        spark.textContent = symbols[i % symbols.length];

        const angle = (Math.PI * 2 * i) / 7 + (Math.random() * 0.4 - 0.2);
        const distance = 52 + Math.random() * 28;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        const rot = Math.round(Math.random() * 90 - 45);

        spark.style.setProperty("--tx", `${tx.toFixed(1)}px`);
        spark.style.setProperty("--ty", `${ty.toFixed(1)}px`);
        spark.style.setProperty("--rot", `${rot}deg`);
        spark.style.color = isLight ? "#e11d48" : "#f59e8b";

        sparkleLayer.appendChild(spark);
        spark.addEventListener("animationend", () => spark.remove(), { once: true });
      }
    }

    showToast(isLight ? "Jamming to lo-fi ♪" : "Stargazing mode ✦");
  });
}


function initCopyEmail() {
  if (!copyEmailBtn) return;

  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || "janahavi.khanvilkar@example.com";
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const tempInput = document.createElement("input");
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      tempInput.remove();
    }

    if (copied) {
      copyEmailBtn.classList.add("copied");
      showToast(`Copied ${email}`);
      setTimeout(() => {
        copyEmailBtn.classList.remove("copied");
      }, 1800);
    } else {
      showToast(`Email: ${email}`);
    }
  });
}

initTheme();
updateLocalTime();
setInterval(updateLocalTime, 15000);
initRoleRotator();
initInteractiveSurface();
initAvatarEasterEgg();
initCopyEmail();
