const STORAGE_KEY = "mi_plan_estetica_v1";

const DAILY_ITEMS = [
  "Entrené",
  "Comí mi proteína",
  "Tomé agua",
  "Tomé creatina",
  "Dormí al menos 7 horas"
];

const ROUTINE = {
  lunes: {
    label: "Lunes",
    title: "Pecho, hombros y tríceps",
    exercises: [
      { id: "lun-1", name: "Press inclinado con mancuernas", meta: "4x6-10 · descanso 2-3 min", rest: 150 },
      { id: "lun-2", name: "Press de banca plano", meta: "3x6-10 · 2 min", rest: 120 },
      { id: "lun-3", name: "Press militar con mancuernas", meta: "3x8-10 · 2 min", rest: 120 },
      { id: "lun-4", name: "Elevaciones laterales", meta: "4x12-20 · 60 s", rest: 60 },
      { id: "lun-5", name: "Fondos en paralelas", meta: "3x8-12 · 90 s", rest: 90 },
      { id: "lun-6", name: "Extensión de tríceps en polea", meta: "3x10-15 · 60 s", rest: 60 }
    ]
  },
  martes: {
    label: "Martes",
    title: "Espalda y bíceps",
    exercises: [
      { id: "mar-1", name: "Dominadas (con lastre si superas 10)", meta: "4x6-10 · 2-3 min", rest: 150 },
      { id: "mar-2", name: "Remo con barra", meta: "4x8-10 · 2 min", rest: 120 },
      { id: "mar-3", name: "Jalón al pecho", meta: "3x10-12 · 90 s", rest: 90 },
      { id: "mar-4", name: "Remo en polea baja", meta: "3x10-12 · 90 s", rest: 90 },
      { id: "mar-5", name: "Face pull", meta: "3x15-20 · 60 s", rest: 60 },
      { id: "mar-6", name: "Curl con barra", meta: "3x8-12 · 90 s", rest: 90 },
      { id: "mar-7", name: "Curl martillo", meta: "2x10-12 · 60 s", rest: 60 }
    ]
  },
  miercoles: {
    label: "Miércoles",
    title: "Piernas y abdomen",
    exercises: [
      { id: "mie-1", name: "Sentadilla", meta: "4x6-10 · 3 min", rest: 180 },
      { id: "mie-2", name: "Peso muerto rumano", meta: "3x8-10 · 2 min", rest: 120 },
      { id: "mie-3", name: "Sentadilla búlgara", meta: "2x8-12 por pierna · 90 s", rest: 90 },
      { id: "mie-4", name: "Curl femoral", meta: "3x10-15 · 90 s", rest: 90 },
      { id: "mie-5", name: "Elevación de gemelos", meta: "4x10-15 · 60 s", rest: 60 },
      { id: "mie-6", name: "Elevación de piernas colgado", meta: "3x10-15 · 60 s", rest: 60 },
      { id: "mie-7", name: "Crunch en polea", meta: "3x12-15 · 60 s", rest: 60 }
    ],
    extraTitle: "Prevención de lesiones para fútbol (miércoles)",
    extraNote: "Antes de jugar: 10 min de trote, movilidad y aceleraciones suaves.",
    extraExercises: [
      { id: "mie-p1", name: "Curl nórdico", meta: "2x4-6 · descanso 90 s", rest: 90 },
      { id: "mie-p2", name: "Plancha Copenhague", meta: "2x15-20 s por lado · 60 s", rest: 60 }
    ]
  },
  jueves: {
    label: "Jueves",
    title: "Hombros, brazos, abdomen y HIIT",
    exercises: [
      { id: "jue-1", name: "Press de hombros en máquina", meta: "3x8-12 · 2 min", rest: 120 },
      { id: "jue-2", name: "Elevaciones laterales en polea", meta: "4x12-20 · 60 s", rest: 60 },
      { id: "jue-3", name: "Pájaros (hombro posterior)", meta: "3x12-20 · 60 s", rest: 60 },
      { id: "jue-4", name: "Curl inclinado", meta: "3x10-12 · 60 s", rest: 60 },
      { id: "jue-5", name: "Extensión de tríceps sobre la cabeza", meta: "3x10-12 · 60 s", rest: 60 },
      { id: "jue-6", name: "Rueda abdominal", meta: "3x8-12 · 60 s", rest: 60 },
      { id: "jue-7", name: "HIIT en bicicleta", meta: "8 rondas de 20 s fuerte y 100 s suave", rest: 100 }
    ]
  },
  viernes: {
    label: "Viernes",
    title: "Torso completo",
    exercises: [
      { id: "vie-1", name: "Press inclinado en máquina o Smith", meta: "3x8-12 · 2 min", rest: 120 },
      { id: "vie-2", name: "Dominadas agarre neutro", meta: "3x8-12 · 2 min", rest: 120 },
      { id: "vie-3", name: "Aperturas en polea", meta: "3x12-15 · 60 s", rest: 60 },
      { id: "vie-4", name: "Remo con apoyo en el pecho", meta: "3x8-12 · 90 s", rest: 90 },
      { id: "vie-5", name: "Elevaciones laterales", meta: "3x15-20 · 60 s", rest: 60 },
      { id: "vie-6", name: "Curl y tríceps en superserie", meta: "3x12-15 · 60 s", rest: 60 }
    ]
  },
  sabado: {
    label: "Sábado",
    title: "Fútbol (cuenta como cardio intenso)",
    description: "Si no hay partido: 25-30 min de trote suave y plancha 3x45 s.",
    exercises: [
      { id: "sab-1", name: "Partido de fútbol o trote suave (25-30 min)", meta: "Cardio intenso / moderado", rest: 60 },
      { id: "sab-2", name: "Plancha (si no hay partido)", meta: "3x45 s", rest: 60 }
    ]
  },
  domingo: {
    label: "Domingo",
    title: "Descanso total",
    description: "Caminar está bien.",
    exercises: []
  }
};

let state = loadState();
let currentDay = "lunes";
let progressChart = null;

// Timer state
let timerSeconds = 90;
let timerInterval = null;
let timerRunning = false;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    daily: {},
    exercises: {},
    progress: [
      { date: new Date().toISOString().slice(0, 10), weight: 72, waist: 80 }
    ]
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Navigation tabs
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    if (btn.dataset.tab === "progreso") renderProgressChart();
  });
});

// Daily checklist
function renderDailyChecklist() {
  const ul = document.getElementById("daily-checklist");
  ul.innerHTML = "";
  let doneCount = 0;

  DAILY_ITEMS.forEach((label, idx) => {
    const checked = !!state.daily[idx];
    if (checked) doneCount++;

    const li = document.createElement("li");
    const lbl = document.createElement("label");
    if (checked) lbl.classList.add("done");

    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = checked;
    input.addEventListener("change", () => {
      state.daily[idx] = input.checked;
      saveState();
      renderDailyChecklist();
    });

    lbl.appendChild(input);
    lbl.appendChild(document.createTextNode(label));
    li.appendChild(lbl);
    ul.appendChild(li);
  });

  document.getElementById("daily-counter").textContent = `${doneCount} / ${DAILY_ITEMS.length}`;
}

// Routine day selector
function renderDaySelector() {
  const container = document.getElementById("day-selector");
  container.innerHTML = "";
  Object.keys(ROUTINE).forEach((key) => {
    const btn = document.createElement("button");
    btn.className = `day-btn ${key === currentDay ? "active" : ""}`;
    btn.textContent = ROUTINE[key].label;
    btn.addEventListener("click", () => {
      currentDay = key;
      renderDaySelector();
      renderDayContent();
    });
    container.appendChild(btn);
  });
}

function buildExerciseRow(ex) {
  const saved = state.exercises[ex.id] || { done: false, weight: "" };

  const row = document.createElement("div");
  row.className = `exercise-item ${saved.done ? "done" : ""}`;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = !!saved.done;
  checkbox.addEventListener("change", () => {
    state.exercises[ex.id] = { ...saved, done: checkbox.checked };
    saveState();
    row.classList.toggle("done", checkbox.checked);
  });

  const info = document.createElement("div");
  info.innerHTML = `<div class="ex-name">${ex.name}</div><div class="ex-meta">${ex.meta}</div>`;

  const weight = document.createElement("input");
  weight.type = "text";
  weight.className = "weight-input";
  weight.placeholder = "Peso (kg)";
  weight.value = saved.weight || "";
  weight.addEventListener("input", () => {
    state.exercises[ex.id] = {
      ...(state.exercises[ex.id] || { done: false }),
      weight: weight.value
    };
    saveState();
  });

  const restBtn = document.createElement("button");
  restBtn.className = "btn-chip rest-trigger";
  restBtn.textContent = `${ex.rest} s`;
  restBtn.addEventListener("click", () => {
    setTimer(ex.rest, `Descanso: ${ex.name}`);
    startTimer();
  });

  row.appendChild(checkbox);
  row.appendChild(info);
  row.appendChild(weight);
  row.appendChild(restBtn);
  return row;
}

function renderDayContent() {
  const day = ROUTINE[currentDay];
  const container = document.getElementById("day-content");
  container.innerHTML = "";

  const h2 = document.createElement("h2");
  h2.textContent = `${day.label}: ${day.title}`;
  container.appendChild(h2);

  if (day.description) {
    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = day.description;
    container.appendChild(p);
  }

  if (day.exercises && day.exercises.length) {
    const list = document.createElement("div");
    list.className = "exercise-list";
    day.exercises.forEach((ex) => list.appendChild(buildExerciseRow(ex)));
    container.appendChild(list);
  }

  if (day.extraExercises) {
    const extra = document.createElement("div");
    extra.className = "extra-block";

    const eh3 = document.createElement("h3");
    eh3.textContent = day.extraTitle;
    extra.appendChild(eh3);

    const list = document.createElement("div");
    list.className = "exercise-list";
    day.extraExercises.forEach((ex) => list.appendChild(buildExerciseRow(ex)));
    extra.appendChild(list);

    const note = document.createElement("p");
    note.className = "muted";
    note.style.marginTop = "10px";
    note.textContent = day.extraNote;
    extra.appendChild(note);

    container.appendChild(extra);
  }
}

// Timer logic
function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function updateTimerUI() {
  document.getElementById("timer-display").textContent = formatTime(timerSeconds);
  document.getElementById("timer-toggle").textContent = timerRunning ? "Pausar" : "Iniciar";
}

function setTimer(sec, label = "Listo para iniciar") {
  stopTimer();
  timerSeconds = sec;
  document.getElementById("timer-label").textContent = label;
  updateTimerUI();
}

function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } catch (e) {}
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
}

function startTimer() {
  if (timerRunning) return;
  timerRunning = true;
  updateTimerUI();
  timerInterval = setInterval(() => {
    timerSeconds--;
    if (timerSeconds <= 0) {
      timerSeconds = 0;
      stopTimer();
      document.getElementById("timer-label").textContent = "¡Descanso terminado!";
      playBeep();
    }
    updateTimerUI();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  updateTimerUI();
}

document.querySelectorAll(".timer-controls .btn-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    const t = Number(btn.dataset.time);
    setTimer(t, `Descanso seleccionado: ${t} s`);
  });
});

document.getElementById("timer-toggle").addEventListener("click", () => {
  if (timerRunning) stopTimer();
  else startTimer();
});

document.getElementById("timer-reset").addEventListener("click", () => {
  setTimer(90, "Listo para iniciar");
});

// Progress log & chart
document.getElementById("prog-date").value = new Date().toISOString().slice(0, 10);

document.getElementById("progress-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const date = document.getElementById("prog-date").value;
  const weight = parseFloat(document.getElementById("prog-weight").value);
  const waist = parseFloat(document.getElementById("prog-waist").value);

  state.progress.push({ date, weight, waist });
  state.progress.sort((a, b) => a.date.localeCompare(b.date));
  saveState();

  document.getElementById("prog-weight").value = "";
  document.getElementById("prog-waist").value = "";

  renderProgressTable();
  renderProgressChart();
});

function renderProgressTable() {
  const tbody = document.getElementById("progress-tbody");
  tbody.innerHTML = "";

  state.progress.forEach((entry, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${entry.date}</td>
      <td>${entry.weight} kg</td>
      <td>${entry.waist} cm</td>
      <td><button class="btn-danger" data-idx="${idx}">Eliminar</button></td>
    `;
    tr.querySelector("button").addEventListener("click", () => {
      state.progress.splice(idx, 1);
      saveState();
      renderProgressTable();
      renderProgressChart();
    });
    tbody.appendChild(tr);
  });
}

function renderProgressChart() {
  const ctx = document.getElementById("progress-chart").getContext("2d");
  if (progressChart) progressChart.destroy();

  const labels = state.progress.map((e) => e.date);
  const weights = state.progress.map((e) => e.weight);
  const waists = state.progress.map((e) => e.waist);

  progressChart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Peso (kg)",
          data: weights,
          borderColor: "#10b981",
          backgroundColor: "rgba(16, 185, 129, 0.15)",
          tension: 0.3,
          yAxisID: "y"
        },
        {
          label: "Cintura (cm)",
          data: waists,
          borderColor: "#06b6d4",
          backgroundColor: "rgba(6, 182, 212, 0.15)",
          tension: 0.3,
          yAxisID: "y1"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#e8eef7" } }
      },
      scales: {
        x: { ticks: { color: "#93a4be" }, grid: { color: "#253147" } },
        y: {
          type: "linear",
          position: "left",
          ticks: { color: "#10b981" },
          grid: { color: "#253147" }
        },
        y1: {
          type: "linear",
          position: "right",
          ticks: { color: "#06b6d4" },
          grid: { drawOnChartArea: false }
        }
      }
    }
  });
}

// Init
renderDailyChecklist();
renderDaySelector();
renderDayContent();
updateTimerUI();
renderProgressTable();
renderProgressChart();