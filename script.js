(function () {
  var BIRTHDAY_MONTH_INDEX = 7; // August. JavaScript months start at 0.
  var BIRTHDAY_DAY = 9;
  // Secret password to unlock the surprise before August 9.
  var SECRET_PASSWORD = "AnanthaVayuSatyaAnnuHemanth";
  var UNLOCK_STORAGE_KEY = "vayuu-surprise-unlocked";
  var urlParams = new URLSearchParams(window.location.search);
  var previewEnabled = urlParams.get("preview") === "1";
  var keyParam = urlParams.get("key");
  var surpriseOpened = false;
  var candlesBlown = false;
  var revealObserver = null;

  var elements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds"),
    countdownLabel: document.querySelector(".countdown-label"),
    lockedPanel: document.getElementById("locked-panel"),
    surprise: document.getElementById("surprise"),
    previewNote: document.getElementById("preview-note"),
    revealHearts: document.getElementById("reveal-hearts"),
    cakeCeremony: document.getElementById("cake-ceremony"),
    cakeCandles: document.getElementById("cake-candles"),
    blowButton: document.getElementById("blow-candles"),
    cakeHint: document.getElementById("cake-hint"),
    secretForm: document.getElementById("secret-form"),
    secretPassword: document.getElementById("secret-password"),
    secretError: document.getElementById("secret-error"),
    secretUnlock: document.getElementById("secret-unlock")
  };

  function pad(value) {
    return String(value).padStart(2, "0");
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

  function setupRevealObserver() {
    if (revealObserver || !elements.surprise) {
      return;
    }

    revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -40px 0px" }
    );

    elements.surprise.querySelectorAll(".reveal-block").forEach(function (block, index) {
      block.style.transitionDelay = Math.min(index * 0.08, 0.72) + "s";
      revealObserver.observe(block);
    });
  }

  function spawnFloatingPetals() {
    if (!elements.revealHearts) {
      return;
    }

    var symbols = ["\u2665", "\u2728", "\u2661"];

    for (var index = 0; index < 14; index += 1) {
      window.setTimeout(function () {
        var petal = document.createElement("span");
        petal.className = "floating-petal";
        petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        petal.style.left = Math.random() * 100 + "%";
        petal.style.animationDelay = Math.random() * 1.2 + "s";
        petal.style.fontSize = 0.8 + Math.random() * 0.9 + "rem";
        elements.revealHearts.appendChild(petal);

        window.setTimeout(function () {
          petal.remove();
        }, 5200);
      }, index * 280);
    }
  }

  function launchSoftHearts() {
    var bursts = 8;

    for (var index = 0; index < bursts; index += 1) {
      window.setTimeout(function () {
        var heart = document.createElement("span");
        heart.className = "soft-heart";
        heart.textContent = "\u2665";
        heart.style.left = 10 + Math.random() * 80 + "vw";
        heart.style.top = 30 + Math.random() * 50 + "vh";
        heart.style.animationDelay = Math.random() * 0.4 + "s";
        document.body.appendChild(heart);

        window.setTimeout(function () {
          heart.remove();
        }, 4600);
      }, index * 600);
    }
  }

  function launchConfetti() {
    var colors = ["#ff4f87", "#d81f62", "#ffb199", "#d9c4ff", "#ffffff"];
    var pieces = 64;

    for (var index = 0; index < pieces; index += 1) {
      window.setTimeout(function () {
        var confetti = document.createElement("span");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.35 + "s";
        confetti.style.transform = "rotate(" + Math.random() * 180 + "deg)";
        confetti.style.width = 6 + Math.random() * 8 + "px";
        confetti.style.height = 10 + Math.random() * 10 + "px";
        document.body.appendChild(confetti);

        window.setTimeout(function () {
          confetti.remove();
        }, 3600);
      }, index * 35);
    }
  }

  function revealSurpriseContent() {
    elements.surprise.hidden = false;
    elements.surprise.classList.add("is-open");
    setupRevealObserver();
    launchConfetti();
    spawnFloatingPetals();
    launchSoftHearts();

    window.requestAnimationFrame(function () {
      var opening = elements.surprise.querySelector(".surprise-reveal");
      if (opening) {
        opening.classList.add("is-visible");
        if (revealObserver) {
          revealObserver.unobserve(opening);
        }
      }
    });

    window.setTimeout(function () {
      elements.surprise.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 350);
  }

  function closeCakeCeremony() {
    if (!elements.cakeCeremony) {
      revealSurpriseContent();
      return;
    }

    elements.cakeCeremony.classList.add("is-leaving");
    document.body.classList.remove("ceremony-open");

    window.setTimeout(function () {
      elements.cakeCeremony.hidden = true;
      revealSurpriseContent();
    }, 900);
  }

  function showBlowWind() {
    var wind = document.createElement("span");
    wind.className = "blow-wind";
    wind.textContent = "\u{1F4A8}";
    wind.style.left = "58%";
    wind.style.top = "42%";
    document.body.appendChild(wind);

    window.setTimeout(function () {
      wind.remove();
    }, 800);
  }

  function blowOutCandles() {
    if (candlesBlown || !elements.cakeCandles) {
      return;
    }

    candlesBlown = true;
    elements.blowButton.disabled = true;
    elements.blowButton.textContent = "Candles out...";
    showBlowWind();

    var candles = elements.cakeCandles.querySelectorAll(".candle");

    candles.forEach(function (candle, index) {
      window.setTimeout(function () {
        candle.classList.add("is-out");
      }, index * 140);
    });

    window.setTimeout(function () {
      if (elements.cakeHint) {
        elements.cakeHint.textContent = "Your wish is on its way... opening your surprise.";
      }
      if (elements.blowButton) {
        elements.blowButton.textContent = "Surprise opening...";
      }
    }, candles.length * 140 + 200);

    window.setTimeout(function () {
      closeCakeCeremony();
    }, candles.length * 140 + 1200);
  }

  function openCakeCeremony() {
    if (!elements.cakeCeremony) {
      revealSurpriseContent();
      return;
    }

    document.body.classList.add("ceremony-open");
    elements.cakeCeremony.hidden = false;
    elements.blowButton.disabled = false;
    elements.blowButton.textContent = "Blow the candles";

    window.setTimeout(function () {
      elements.blowButton.focus();
    }, 400);
  }

  function isUnlockedByPassword() {
    try {
      return window.sessionStorage.getItem(UNLOCK_STORAGE_KEY) === "1";
    } catch (error) {
      return false;
    }
  }

  function rememberPasswordUnlock() {
    try {
      window.sessionStorage.setItem(UNLOCK_STORAGE_KEY, "1");
    } catch (error) {
      // Ignore storage errors and still open the surprise.
    }
  }

  function hasValidKeyParam() {
    return keyParam === SECRET_PASSWORD;
  }

  function isBirthdayWindow(now) {
    var birthdayStart = new Date(now.getFullYear(), BIRTHDAY_MONTH_INDEX, BIRTHDAY_DAY, 0, 0, 0);
    var birthdayEnd = new Date(now.getFullYear(), BIRTHDAY_MONTH_INDEX, BIRTHDAY_DAY + 1, 0, 0, 0);
    return now >= birthdayStart && now < birthdayEnd;
  }

  function canOpenSurprise(now) {
    return (
      previewEnabled ||
      isBirthdayWindow(now) ||
      isUnlockedByPassword() ||
      hasValidKeyParam()
    );
  }

  function showSecretError(message) {
    if (!elements.secretError) {
      return;
    }

    elements.secretError.textContent = message;
    elements.secretError.hidden = false;

    if (elements.secretUnlock) {
      elements.secretUnlock.classList.add("is-shaking");
      window.setTimeout(function () {
        elements.secretUnlock.classList.remove("is-shaking");
      }, 520);
    }
  }

  function hideSecretError() {
    if (elements.secretError) {
      elements.secretError.hidden = true;
    }
  }

  function tryPasswordUnlock(rawPassword) {
    var password = String(rawPassword || "").trim();

    if (!password) {
      showSecretError("Please enter the secret key.");
      return false;
    }

    if (password !== SECRET_PASSWORD) {
      showSecretError("Not quite right. Try again, my love.");
      return false;
    }

    hideSecretError();
    rememberPasswordUnlock();
    showSurprise();
    return true;
  }

  function handleSecretSubmit(event) {
    event.preventDefault();
    tryPasswordUnlock(elements.secretPassword ? elements.secretPassword.value : "");
  }

  function showSurprise() {
    if (surpriseOpened) {
      return;
    }

    surpriseOpened = true;
    elements.lockedPanel.hidden = true;
    elements.countdownLabel.textContent = "The surprise is open today";
    setCountdownValues(0, 0, 0, 0);

    if (previewEnabled) {
      elements.previewNote.hidden = false;
    }

    openCakeCeremony();
  }

  function updateCountdown() {
    var now = new Date();

    if (canOpenSurprise(now)) {
      if (hasValidKeyParam()) {
        rememberPasswordUnlock();
      }
      showSurprise();
      return;
    }

    var distance = getNextBirthday(now).getTime() - now.getTime();
    var totalSeconds = Math.max(0, Math.floor(distance / 1000));

    if (totalSeconds <= 0 && isBirthdayWindow(now)) {
      showSurprise();
      return;
    }

    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;

    setCountdownValues(days, hours, minutes, seconds);
  }

  if (elements.blowButton) {
    elements.blowButton.addEventListener("click", blowOutCandles);
  }

  if (elements.secretForm) {
    elements.secretForm.addEventListener("submit", handleSecretSubmit);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
})();
