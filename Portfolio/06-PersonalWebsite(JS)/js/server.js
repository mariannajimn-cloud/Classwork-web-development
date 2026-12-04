function addToSchedule() {
  const date      = document.getElementById("date").value;
  const startTime = document.getElementById("start-time").value;
  const endTime   = document.getElementById("end-time").value;
  const activity  = document.getElementById("activity").value;
  const place     = document.getElementById("place").value;
  const notes     = document.getElementById("notes").value;
  const isBusy    = document.getElementById("busy").checked;

  const typeSelect = document.getElementById("type");
  const type = typeSelect.options[typeSelect.selectedIndex].text;

  const busyFree = isBusy ? "Busy" : "Free";

  // Mismo orden que las columnas de la tabla
  const values = [date, startTime, endTime, activity, place, type, notes, busyFree];

  const row = document.createElement("tr");
  for (const value of values) {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
  }

  document.getElementById("schedule-body").appendChild(row);
}

// Espero a que cargue toda la página antes de buscar el formulario
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("schedule-form");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    addToSchedule();
    form.reset();
  });
});