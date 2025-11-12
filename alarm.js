let selectTime = document.querySelector(".display");
let selectHour = document.querySelector(".select-hour");
let selectMinute = document.querySelector(".select-minute");
let selectAmPm = document.querySelector(".ampm");
let button = document.querySelector(".btn");

let setAlarmTime;
let isAlarmSet = false;
let ringtone = new Audio("Dahaa Theme.mp3");

for (let i = 1; i <= 12; i++) {
  let value = i < 10 ? `0${i}` : i;
  selectHour.innerHTML += `<option value='${value}'>${value}</option>`;
}
for (let i = 0; i < 60; i++) {
  const element = i < 10 ? `0${i}` : i;
  selectMinute.innerHTML += `<option value='${element}'>${element}</option>`;
}

setInterval(() => {
  let data = new Date();
  let h = data.getHours();
  let m = data.getMinutes();
  let s = data.getSeconds();

  let ampm = "AM";
  if (h >= 12) {
    h = h - 12;
    ampm = "PM";
  }
  if (h === 0) {
    h = 12;
  }
  h = h < 10 ? `0${h}` : h;
  let minutes = m < 10 ? `0${m}` : m;
  let seconds = s < 10 ? `0${s}` : s;

  selectTime.textContent = `${h}:${minutes}:${seconds}:${ampm}`;

  if (setAlarmTime === `${h}:${minutes}:${seconds}` && isAlarmSet) {
    ringtone.play();
    ringtone.loop = true;
  }
}, 1000);

button.addEventListener("click", function () {
  if (isAlarmSet) {
    setAlarmTime = "";
    ringtone.pause();
    ringtone.currentTime = 0;
    button.textContent = "set Alarm";
    selectHour.disabled = false;
    selectMinute.disabled = false;
    selectAmPm.disabled = false;
    isAlarmSet = false;
  } else {
    setAlarmTime = `${selectHour.value}:${selectMinute.value}:${selectAmPm.value}`;
    button.textContent = "Reset Alarm";
    selectHour.disabled = true;
    selectMinute.disabled = true;
    selectAmPm.disabled = true;
    isAlarmSet = true;
  }
});
