const startDate = new Date("2026-12-07T00:00:00");

function updateDaysTogether() {
  const today = new Date();
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const millisecondsPerDay = 1000 * 60 * 60 * 24;
  const days = Math.max(0, Math.floor((today - start) / millisecondsPerDay));
  document.getElementById("daysTogether").textContent = days;
}

updateDaysTogether();
