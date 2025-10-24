const handHour = document.querySelector("#handHour");
const handMinute = document.querySelector("#handMinute");
const handSecond = document.querySelector("#handSecond");
const digital = document.querySelector("#digital");

(function drawMarks() {
  const ticksBox = document.querySelector("#ticks");
  const marksBox = document.querySelector("#marks");

  for (let i = 0; i < 60; i++) {
    const element = document.createElement("div");
    element.className = "tick";
    element.style.transform = `translate(-50%, -100%) rotate(${i * 6}deg)`;
    ticksBox.appendChild(element);
  }

  for (let i = 0; i < 12; i++) {
    const element = document.createElement("div");
    element.className = "mark";
    element.style.transform = `translate(-50%, -100%) rotate(${i * 30}deg)`;
    marksBox.appendChild(element);
  }
})();

const setTime = () => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const hourDeg = (hours % 12) * 30 + minutes * 0.5;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const secondDeg = seconds * 6;

  handHour.style.transform = `translate(-50%, -100%) rotate(${hourDeg}deg)`;
  handMinute.style.transform = `translate(-50%, -100%) rotate(${minuteDeg}deg)`;
  handSecond.style.transform = `translate(-50%, -100%) rotate(${secondDeg}deg)`;

  const pad = (num) => String(num).padStart(2, "0");
  digital.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
};

setTime();
setInterval(setTime, 1000);

// let now = new Date();
// console.log(now);
// console.log(now.toLocaleDateString());
// console.log(now.getFullYear());
// console.log(now.getMonth() + 1);
// console.log(now.getDate());
// console.log(now.getDay());
// console.log(now.getHours());
// console.log(now.getMinutes());
// console.log(now.getSeconds());
// console.log(now.getMilliseconds());





const timeEl = document.getElementById('time');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');

let timerId = null;

function updateClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  timeEl.textContent = `${hh}:${mm}:${ss}`;
}

function startClock() {
  if (timerId !== null) return;
  updateClock();
  timerId = setInterval(updateClock, 1000);
}

function stopClock() {
  clearInterval(timerId);
  timerId = null;
}

startBtn.addEventListener('click', startClock);
stopBtn.addEventListener('click', stopClock);

// Стартуем сразу (если нужно — можешь убрать эту строку)
startClock();
