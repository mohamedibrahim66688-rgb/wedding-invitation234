const targetDate = new Date("2027-12-17T00:00:00");

const entrance = document.getElementById("entrance");
const enterButton = document.getElementById("enterButton");
const shareButton = document.getElementById("shareButton");
const petals = document.getElementById("petals");
const confetti = document.getElementById("confetti");

enterButton.addEventListener("click", () => {
  entrance.classList.add("is-opening");
  enterButton.disabled = true;
  createConfetti();
  window.setTimeout(() => {
    entrance.classList.add("is-hidden");
  }, 1350);
});

for (let i = 0; i < 18; i += 1) {
  const petal = document.createElement("span");
  petal.style.setProperty("--x", `${Math.random() * 100}vw`);
  petal.style.setProperty("--delay", `${Math.random() * -18}s`);
  petal.style.setProperty("--duration", `${10 + Math.random() * 8}s`);
  petal.style.setProperty("--size", `${7 + Math.random() * 8}px`);
  petals.appendChild(petal);
}

function createConfetti() {
  const colors = ["#c69a62", "#8a4f3a", "#d8bf91", "#9ba78d", "#fffaf2"];
  for (let i = 0; i < 42; i += 1) {
    const piece = document.createElement("span");
    piece.style.setProperty("--left", `${20 + Math.random() * 60}%`);
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    piece.style.setProperty("--delay", `${Math.random() * 0.35}s`);
    piece.style.setProperty("--duration", `${1.8 + Math.random() * 1.4}s`);
    piece.style.setProperty("--color", colors[i % colors.length]);
    confetti.appendChild(piece);
  }
  window.setTimeout(() => confetti.replaceChildren(), 3500);
}

shareButton.addEventListener("click", async () => {
  const shareData = {
    title: "دعوة زفاف عبدالرحمن وندى",
    text: "يسعدنا دعوتكم لحضور حفل زفافنا في 17 ديسمبر 2027",
    url: window.location.href,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(window.location.href);
      shareButton.lastChild.textContent = " تم نسخ الرابط";
      window.setTimeout(() => {
        shareButton.lastChild.textContent = " مشاركة الدعوة";
      }, 1800);
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      shareButton.lastChild.textContent = " مشاركة الدعوة";
    }
  }
});

const rsvpForm = document.getElementById("rsvpForm");
const rsvpMessage = document.getElementById("rsvpMessage");

rsvpForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(rsvpForm);
  const name = formData.get("name").trim();
  const attendance = formData.get("attendance");

  rsvpMessage.textContent = attendance === "حضور"
    ? `سعداء بتشريفك يا ${name}، ننتظر حضورك بفارغ الصبر.`
    : `نعتذر لعدم تمكنك من الحضور يا ${name}، وتشرفت دعوتنا بك.`;

  rsvpForm.reset();
});

const elements = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  countdown: document.getElementById("countdown"),
};

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const remaining = targetDate.getTime() - Date.now();

  if (remaining <= 0) {
    elements.days.textContent = "00";
    elements.hours.textContent = "00";
    elements.minutes.textContent = "00";
    elements.seconds.textContent = "00";
    elements.countdown.setAttribute("aria-label", "بدأ يوم الزفاف");
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  elements.days.textContent = pad(days);
  elements.hours.textContent = pad(hours);
  elements.minutes.textContent = pad(minutes);
  elements.seconds.textContent = pad(seconds);
  elements.countdown.setAttribute(
    "aria-label",
    `${days} يوم و${hours} ساعة و${minutes} دقيقة و${seconds} ثانية`
  );
}

updateCountdown();
setInterval(updateCountdown, 1000);
