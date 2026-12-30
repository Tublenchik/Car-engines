const engines = [
  {
    cylinders: 4,
    name: "V4",
    subtitle: "Лёгкая классика",
    engine: "Ford Taunus V4 (1700)",
    description: "Компактный двигатель с развалом 60°. Необычная схема с балансирным валом помогала сгладить вибрации небольшого V4.",
    displacement: "1 699 см³",
    power: "65 л.с. (48 кВт) при 4 500 об/мин",
    torque: "Пер. версия — около 125 Н·м",
    angle: "60°",
    valves: "8 · OHV",
    induction: "Атмосферный, карбюратор",
    cooling: "Жидкостное",
    fuel: "Бензин",
    models: "Ford Taunus 17M; Saab 95 V4 и Saab 96 V4",
    years: "1962–1981 · семейство Taunus",
    redline: 5000,
  },
  {
    cylinders: 6,
    name: "V6",
    subtitle: "Универсальный баланс",
    engine: "Nissan VQ35DE",
    description: "Один из самых известных серийных V6: алюминиевые блок и головки, два верхних распредвала на каждый ряд и плавная работа.",
    displacement: "3 498 см³",
    power: "до 280 л.с. (209 кВт)",
    torque: "до 363 Н·м",
    angle: "60°",
    valves: "24 · DOHC",
    induction: "Атмосферный, распределённый впрыск",
    cooling: "Жидкостное",
    fuel: "Бензин",
    models: "Nissan 350Z, Murano и Maxima; Infiniti G35",
    years: "С 2000-х · Nissan 350Z и другие",
    redline: 7000,
  },
  {
    cylinders: 8,
    name: "V8",
    subtitle: "Американская легенда",
    engine: "GM LS3",
    description: "Крупный атмосферный small-block с центральным распредвалом. Широкий рабочий диапазон и высокий крутящий момент на низких оборотах.",
    displacement: "6 162 см³",
    power: "430 л.с. (321 кВт) при 5 900 об/мин",
    torque: "575 Н·м при 4 600 об/мин",
    angle: "90°",
    valves: "16 · OHV",
    induction: "Атмосферный, распределённый впрыск",
    cooling: "Жидкостное",
    fuel: "Бензин",
    models: "Chevrolet Corvette C6; Camaro SS (с МКПП)",
    years: "2008–2013 · Chevrolet Corvette C6",
    redline: 6500,
  },
  {
    cylinders: 10,
    name: "V10",
    subtitle: "Высокие обороты",
    engine: "BMW S85B50",
    description: "Высокооборотный атмосферный двигатель с индивидуальными дросселями и системой изменения фаз Double-VANOS.",
    displacement: "4 999 см³",
    power: "507 л.с. (373 кВт) при 7 750 об/мин",
    torque: "520 Н·м при 6 100 об/мин",
    angle: "90°",
    valves: "40 · DOHC",
    induction: "Атмосферный, индивидуальные дроссели",
    cooling: "Жидкостное",
    fuel: "Бензин",
    models: "BMW M5 (E60/E61) и M6 (E63/E64)",
    years: "2005–2010 · BMW M5 E60 / M6",
    redline: 8250,
  },
  {
    cylinders: 12,
    name: "V12",
    subtitle: "Гладкая мощность",
    engine: "Ferrari F140 GA",
    description: "Атмосферный 65-градусный V12 с непосредственным впрыском и сухим картером. Пример — двигатель Ferrari 812 Superfast.",
    displacement: "6 496 см³",
    power: "800 CV (588 кВт) при 8 500 об/мин",
    torque: "718 Н·м при 7 000 об/мин",
    angle: "65°",
    valves: "48 · DOHC",
    induction: "Атмосферный, непосредственный впрыск",
    cooling: "Жидкостное",
    fuel: "Бензин",
    models: "Ferrari 812 Superfast",
    years: "2017–2020 · Ferrari 812 Superfast",
    redline: 8900,
  },
  {
    cylinders: 16,
    name: "V16",
    subtitle: "Редкость большого класса",
    engine: "Cadillac Series 452-A",
    description: "Ранний серийный автомобильный V16: два ряда по восемь цилиндров, плавная отдача и внушительные размеры для автомобиля 1930-х.",
    displacement: "7 413 см³",
    power: "165 л.с. (123 кВт) при 3 400 об/мин",
    torque: "Точное значение зависит от источника",
    angle: "45°",
    valves: "32 · боковые клапаны",
    induction: "Атмосферный, карбюратор",
    cooling: "Жидкостное",
    fuel: "Бензин",
    models: "Cadillac V-16 Series 452 и 452-A",
    years: "1930–1937 · Cadillac V-16",
    redline: 4000,
  },
];

const grid = document.querySelector("#engine-grid");
const search = document.querySelector("#engine-search");
const filters = [...document.querySelectorAll(".filter-button")];
const countLabel = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
let activeFilter = "all";
let audioContext;
let activeAudio = null;

function miniEngineSvg(cylinders) {
  const perBank = cylinders / 2;
  const pistons = Array.from({ length: perBank }, (_, i) => {
    const x = 18 + (i * 64) / Math.max(perBank - 1, 1);
    return `<rect class="mini-piston" x="${x}" y="26" width="12" height="18" rx="2"/><rect class="mini-piston" x="${x}" y="57" width="12" height="18" rx="2"/>`;
  }).join("");
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="mini-bank" d="M12 20h76v29H12zM12 52h76v29H12z"/><path class="mini-crank" d="M10 50h80"/>${pistons}</svg>`;
}

function diagramSvg(cylinders) {
  const perBank = cylinders / 2;
  const spacing = Math.min(35, 150 / perBank);
  const start = 150 - spacing * (perBank - 1) / 2;
  const upper = [];
  const lower = [];
  for (let i = 0; i < perBank; i++) {
    const x = start + spacing * i;
    upper.push(`<rect class="diagram-piston" x="${x - 7}" y="23" width="14" height="23" rx="2"/><path class="diagram-rod" d="M${x} 46v28"/>`);
    lower.push(`<rect class="diagram-piston" x="${x - 7}" y="114" width="14" height="23" rx="2"/><path class="diagram-rod" d="M${x} 114V86"/>`);
  }
  return `<svg class="diagram" viewBox="0 0 300 160" role="img" aria-label="Схема ${cylinders}-цилиндрового V-образного двигателя">
    <path class="diagram-bank" d="M${start - 19} 16h${(perBank - 1) * spacing + 38}v35H${start - 19}z"/>
    <path class="diagram-bank" d="M${start - 19} 109h${(perBank - 1) * spacing + 38}v35H${start - 19}z"/>
    ${upper.join("")}${lower.join("")}
    <path class="diagram-crank" d="M36 80h228"/>
    <circle class="diagram-crank" cx="150" cy="80" r="13"/>
    <text class="diagram-label" x="9" y="12">РЯД 1 · ${perBank}</text>
    <text class="diagram-label" x="9" y="157">РЯД 2 · ${perBank}</text>
    <text class="diagram-label" x="184" y="75">КОЛЕНВАЛ</text>
  </svg>`;
}

function exteriorSvg(cylinders) {
  const bolts = Array.from({ length: Math.min(cylinders, 12) }, (_, i) => {
    const x = 83 + (i % 6) * 25;
    const y = i < 6 ? 53 : 70;
    return `<circle class="exterior-bolt" cx="${x}" cy="${y}" r="2"/>`;
  }).join("");
  return `<svg class="diagram" viewBox="0 0 300 160" role="img" aria-label="Условный внешний вид V${cylinders}">
    <path class="exterior-engine" d="m35 99 19-37 39-15 37 8 23-18 57 9 45 24-10 41-48 14-58-5-52 9-44-10z"/>
    <path class="exterior-cover" d="m72 57 46-13 27 11-15 32-49 10-24-13z"/>
    <path class="exterior-cover" d="m151 53 26-20 48 8 35 20-12 30-47-8-50 2z"/>
    <path class="exterior-line" d="m47 100 53 8 45-11 49 6 42-14m-97-33-16 34m35-39-4 37m30-29-4 28"/>
    ${bolts}
    <text class="diagram-label" x="15" y="143">УСЛОВНАЯ ИЛЛЮСТРАЦИЯ ДВИГАТЕЛЯ</text>
  </svg>`;
}

function specItem(label, value) {
  return `<div class="spec-item"><span class="spec-label">${label}</span><span class="spec-value">${value}</span></div>`;
}

function makeCard(engine, index) {
  const specs = [
    ["Рабочий объём", engine.displacement],
    ["Мощность", engine.power],
    ["Крутящий момент", engine.torque],
    ["Развал блоков", engine.angle],
    ["ГРМ / клапаны", engine.valves],
    ["Наддув / впуск", engine.induction],
    ["Охлаждение", engine.cooling],
    ["Топливо", engine.fuel],
    ["Автомобили", engine.models],
    ["Годы выпуска", engine.years],
  ].map(([label, value]) => specItem(label, value)).join("");

  return `<details class="engine-card" data-cylinders="${engine.cylinders}" data-search="${`${engine.name} ${engine.engine} ${engine.subtitle} ${engine.models}`.toLowerCase()}">
    <summary class="card-summary">
      <span class="card-topline"><span class="card-number">АРХИТЕКТУРА / 0${index + 1}</span><span class="card-type">${engine.cylinders} ЦИЛИНДРОВ</span></span>
      <span class="card-cylinder-art">${miniEngineSvg(engine.cylinders)}</span>
      <span class="card-title-row"><span class="card-title">${engine.name}<small>${engine.subtitle}</small></span><span class="card-open" aria-hidden="true">+</span></span>
    </summary>
    <div class="card-detail">
      <div class="detail-intro"><div><h3>${engine.engine}</h3><p>${engine.description}</p></div><span class="example-tag">СЕРИЙНЫЙ ПРИМЕР</span></div>
      <div class="spec-grid">${specs}</div>
      <div class="details-visuals">
        <div class="visual-panel"><div class="visual-title">Схема компоновки <span>01 / СХЕМА</span></div>${diagramSvg(engine.cylinders)}</div>
        <div class="visual-panel"><div class="visual-title">Внешний вид <span>02 / ЭСКИЗ</span></div>${exteriorSvg(engine.cylinders)}</div>
      </div>
      <div class="audio-box" data-audio="${engine.cylinders}">
        <div class="audio-top">
          <div><div class="audio-title">Звуковая симуляция V${engine.cylinders}</div><div class="audio-caption">ГЕНЕРАЦИЯ В БРАУЗЕРЕ · ${engine.redline.toLocaleString("ru-RU")} ОБ/МИН МАКС.</div></div>
          <div class="audio-controls">
            <button class="play-button" type="button" aria-label="Запустить звуковую симуляцию V${engine.cylinders}" aria-pressed="false">▶</button>
            <label class="rpm-control"><span class="rpm-label">ОБОРОТЫ</span><output class="rpm-value">${Math.round(engine.redline * 0.42).toLocaleString("ru-RU")}</output><input type="range" min="900" max="${engine.redline}" value="${Math.round(engine.redline * 0.42)}" aria-label="Частота вращения двигателя, оборотов в минуту"></label>
          </div>
        </div>
        <div class="audio-wave" aria-hidden="true">${Array.from({ length: 44 }, (_, i) => `<i style="--i:${i};--h:${5 + ((i * 17 + engine.cylinders * 7) % 15)}px"></i>`).join("")}</div>
      </div>
    </div>
  </details>`;
}

grid.innerHTML = engines.map(makeCard).join("");

function updateCards() {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  for (const card of grid.querySelectorAll(".engine-card")) {
    const matchesFilter = activeFilter === "all" || card.dataset.cylinders === activeFilter;
    const matchesSearch = !query || card.dataset.search.includes(query);
    card.hidden = !(matchesFilter && matchesSearch);
    if (!card.hidden) visible++;
  }
  countLabel.textContent = `${String(visible).padStart(2, "0")} / ${String(engines.length).padStart(2, "0")} ДВИГАТЕЛЕЙ`;
  emptyState.hidden = visible > 0;
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    updateCards();
  });
});

search.addEventListener("input", updateCards);
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === "Escape" && document.activeElement === search) {
    search.value = "";
    updateCards();
    search.blur();
  }
});

function stopAudio() {
  if (!activeAudio) return;
  const { oscillator, gain, box, button } = activeAudio;
  gain.gain.setTargetAtTime(0, audioContext.currentTime, 0.035);
  oscillator.stop(audioContext.currentTime + 0.15);
  box.classList.remove("is-playing");
  button.setAttribute("aria-pressed", "false");
  button.textContent = "▶";
  activeAudio = null;
}

grid.addEventListener("input", (event) => {
  if (!event.target.matches(".rpm-control input")) return;
  const control = event.target.closest(".audio-box");
  control.querySelector(".rpm-value").value = Number(event.target.value).toLocaleString("ru-RU");
  if (activeAudio?.box === control) tuneEngine(control);
});

function tuneEngine(box) {
  if (!activeAudio || activeAudio.box !== box) return;
  const cylinders = Number(box.dataset.audio);
  const rpm = Number(box.querySelector('input[type="range"]').value);
  const firingRate = (rpm * cylinders) / 120;
  activeAudio.oscillator.frequency.setTargetAtTime(firingRate, audioContext.currentTime, 0.06);
  activeAudio.filter.frequency.setTargetAtTime(Math.min(2400, 250 + rpm * 0.24), audioContext.currentTime, 0.08);
}

grid.addEventListener("click", async (event) => {
  const button = event.target.closest(".play-button");
  if (!button) return;
  const box = button.closest(".audio-box");
  if (activeAudio?.box === box) {
    stopAudio();
    return;
  }
  stopAudio();
  audioContext ??= new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === "suspended") await audioContext.resume();

  const cylinders = Number(box.dataset.audio);
  const rpm = Number(box.querySelector('input[type="range"]').value);
  const oscillator = audioContext.createOscillator();
  const overtone = audioContext.createOscillator();
  const filter = audioContext.createBiquadFilter();
  const overtoneGain = audioContext.createGain();
  const gain = audioContext.createGain();
  oscillator.type = "sawtooth";
  overtone.type = "triangle";
  filter.type = "lowpass";
  filter.frequency.value = Math.min(2400, 250 + rpm * 0.24);
  filter.Q.value = 0.8;
  overtoneGain.gain.value = 0.18;
  gain.gain.value = 0;
  oscillator.connect(filter);
  overtone.connect(overtoneGain).connect(filter);
  filter.connect(gain).connect(audioContext.destination);
  const firingRate = (rpm * cylinders) / 120;
  oscillator.frequency.value = firingRate;
  overtone.frequency.value = firingRate * 2.03;
  oscillator.start();
  overtone.start();
  gain.gain.setTargetAtTime(0.16, audioContext.currentTime, 0.08);
  box.classList.add("is-playing");
  button.setAttribute("aria-pressed", "true");
  button.textContent = "■";
  activeAudio = { oscillator, overtone, filter, gain, box, button };
});

updateCards();
