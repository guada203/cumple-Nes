/**
 * ==========================================================
 *  EDITABLE CONFIGURATION (change these values as needed)
 * ==========================================================
 */
const CONFIG = {
  // Event date/time in ISO format with timezone offset.
  // Argentina (Buenos Aires) is UTC-3, so use -03:00.
  // Example: "2026-12-20T11:00:00-03:00"
  EVENT_DATE: "2026-12-20T11:00:00-03:00",

  // WhatsApp number in international format (country code + area + number, no +, no spaces).
  // Example for Argentina (CABA): 5491112345678
  WHATSAPP_NUMBER: "5493794010384",

  // WhatsApp pre-filled message (plain text; it will be URL-encoded automatically).
  WHATSAPP_MESSAGE: "Hola! Confirmo mi asistencia al cumple de Néstor 💙💛"
};
/* ========================================================== */

(function () {
  "use strict";

  // --- Countdown ---
  var targetDate = new Date(CONFIG.EVENT_DATE);

  var daysEl = document.getElementById("days");
  var hoursEl = document.getElementById("hours");
  var minutesEl = document.getElementById("minutes");
  var secondsEl = document.getElementById("seconds");
  var messageEl = document.getElementById("countdown-message");
  var countdownEl = document.getElementById("countdown");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function renderCountdown() {
    var now = new Date();
    var diff = targetDate - now;

    if (isNaN(targetDate.getTime())) {
      messageEl.textContent = "Configurá la fecha del evento en el código (CONFIG.EVENT_DATE).";
      messageEl.className = "countdown-message";
      return;
    }

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      messageEl.textContent = "¡Arrancó el partido! ⚽💙💛";
      messageEl.className = "countdown-message live";
      countdownEl.setAttribute("aria-label", "El evento ya comenzó");
      return false; // stop interval
    }

    var totalSeconds = Math.floor(diff / 1000);
    var days = Math.floor(totalSeconds / (3600 * 24));
    var hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
    messageEl.textContent = "";
    messageEl.className = "countdown-message";
    return true;
  }

  // Initial render
  var keepGoing = renderCountdown();

  // Update every second (only if countdown is still active)
  if (keepGoing !== false) {
    var timer = setInterval(function () {
      var cont = renderCountdown();
      if (cont === false) {
        clearInterval(timer);
      }
    }, 1000);
  }

  // --- WhatsApp link ---
  // Builds the RSVP link from CONFIG so it's easy to change in one place.
  var rsvpBtn = document.getElementById("rsvp-btn");
  if (rsvpBtn && CONFIG.WHATSAPP_NUMBER) {
    var waText = encodeURIComponent(CONFIG.WHATSAPP_MESSAGE || "");
    rsvpBtn.href = "https://wa.me/" + CONFIG.WHATSAPP_NUMBER + "?text=" + waText;
  }
})();
