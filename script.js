(function () {
  var BIRTHDAY_MONTH_INDEX = 7; // August. JavaScript months start at 0.
  var BIRTHDAY_DAY = 9;
  var previewEnabled = new URLSearchParams(window.location.search).get("preview") === "1";
  var surpriseOpened = false;

  var elements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds"),
    countdownLabel: document.querySelector(".countdown-label"),
    lockedPanel: document.getElementById("locked-panel"),
    surprise: document.getElementById("surprise"),
    previewNote: document.getElementById("preview-note")
  };

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function isBirthday(date) {
    return date.getMonth() === BIRTHDAY_MONTH_INDEX && date.getDate() === BIRTHDAY_DAY;
  }

  function getNextBirthday(now) {
    var target = new Date(now.getFullYear(), BIRTHDAY_MONTH_INDEX, BIRTHDAY_DAY, 0, 0, 0);

    if (now >= new Date(now.getFullYear(), BIRTHDAY_MONTH_INDEX, BIRTHDAY_DAY + 1, 0, 0, 0)) {
      target = new Date(now.getFullYear() + 1, BIRTHDAY_MONTH_INDEX, BIRTHDAY_DAY, 0, 0, 0);
    }

    return target;
  }

  function setCountdownValues(days, hours, minutes, seconds) {
    elements.days.textContent = pad(days);
    elements.hours.textContent = pad(hours);
    elements.minutes.textContent = pad(minutes);
    elements.seconds.textContent = pad(seconds);
  }

  function showSurprise() {
    if (surpriseOpened) {
      return;
    }

    surpriseOpened = true;
    elements.lockedPanel.hidden = true;
    elements.surprise.hidden = false;
    elements.countdownLabel.textContent = "The surprise is open today";
    setCountdownValues(0, 0, 0, 0);

    if (previewEnabled) {
      elements.previewNote.hidden = false;
    }

    launchConfetti();
  }

  function updateCountdown() {
    var now = new Date();

    if (previewEnabled || isBirthday(now)) {
      showSurprise();
      return;
    }

    var distance = getNextBirthday(now).getTime() - now.getTime();
    var totalSeconds = Math.max(0, Math.floor(distance / 1000));
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;

    setCountdownValues(days, hours, minutes, seconds);
  }

  function launchConfetti() {
    var colors = ["#ff4f87", "#d81f62", "#ffb199", "#d9c4ff", "#ffffff"];
    var pieces = 42;

    for (var index = 0; index < pieces; index += 1) {
      window.setTimeout(function () {
        var confetti = document.createElement("span");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.35 + "s";
        confetti.style.transform = "rotate(" + Math.random() * 180 + "deg)";
        document.body.appendChild(confetti);

        window.setTimeout(function () {
          confetti.remove();
        }, 3600);
      }, index * 45);
    }
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
})();
