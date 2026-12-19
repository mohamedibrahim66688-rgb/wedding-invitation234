const targetDate = new Date("2027-12-17T00:00:00");

const entrance = document.getElementById("entrance");
const enterButton = document.getElementById("enterButton");

enterButton.addEventListener("click", () => {
  entrance.classList.add("is-opening");
  enterButton.disabled = true;
  window.setTimeout(() => {
    entrance.classList.add("is-hidden");
  }, 1350);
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
