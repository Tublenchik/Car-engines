const vEngines = [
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

const inlineEngines = [
  {
    cylinders: 1, layout: "I", aspiration: "natural", name: "I1", subtitle: "Исторический одноцилиндровый",
    engine: "Benz Patent-Motorwagen",
    description: "Ранний бензиновый автомобиль с одним горизонтальным цилиндром. Серийного автомобильного I1 с турбонаддувом нет; турбоверсия ниже показана только как учебная схема.",
    displacement: "954 см³", power: "0,75 л.с. (0,55 кВт)", torque: "Нет надёжных данных",
    angle: "Не применяется", valves: "Ранняя 4-тактная схема", induction: "Атмосферный, карбюратор",
    cooling: "Водяное испарительное", fuel: "Бензин / лигроин", models: "Benz Patent-Motorwagen",
    years: "1886 · исторический автомобиль", redline: 1800, exampleTag: "ИСТОРИЧЕСКИЙ ПРИМЕР",
  },
  {
    cylinders: 1, layout: "I", aspiration: "turbo", name: "I1 Turbo", subtitle: "Учебная конфигурация",
    engine: "Одноцилиндровый I1 с турбонаддувом",
    description: "Учебная компоновка. Надёжных серийных автомобильных примеров I1 Turbo и подтверждённых характеристик нет.",
    displacement: "Нет серийных данных", power: "Нет серийных данных", torque: "Нет серийных данных",
    angle: "Не применяется", valves: "Зависит от проекта", induction: "Турбонаддув · проектный вариант",
    cooling: "Зависит от проекта", fuel: "Зависит от проекта", models: "Серийных автомобильных моделей нет",
    years: "Экспериментальная / учебная схема", redline: 3500, exampleTag: "БЕЗ СЕРИЙНЫХ ПРИМЕРОВ",
  },
  {
    cylinders: 2, layout: "I", aspiration: "natural", name: "I2", subtitle: "Компактный атмосферный",
    engine: "Fiat 500 — двигатель 110F",
    description: "Воздушно-охлаждаемый двухцилиндровый двигатель классического Fiat 500. Скромная мощность компенсировалась малой массой автомобиля.",
    displacement: "499,5 см³", power: "18 л.с. (13 кВт)", torque: "Около 30 Н·м",
    angle: "Не применяется", valves: "8 · OHV", induction: "Атмосферный, карбюратор",
    cooling: "Воздушное", fuel: "Бензин", models: "Fiat 500 F / L",
    years: "1965–1972 · Fiat 500", redline: 5000,
  },
  {
    cylinders: 2, layout: "I", aspiration: "turbo", name: "I2 Turbo", subtitle: "Малый объём, турбонаддув",
    engine: "Fiat TwinAir Turbo",
    description: "Серийный двухцилиндровый бензиновый мотор с турбиной и системой MultiAir.",
    displacement: "875 см³", power: "85 л.с. (63 кВт) при 5 500 об/мин", torque: "145 Н·м при 1 900 об/мин",
    angle: "Не применяется", valves: "8 · SOHC, MultiAir", induction: "Турбонаддув, MultiAir",
    cooling: "Жидкостное", fuel: "Бензин", models: "Fiat 500 TwinAir; Fiat Panda TwinAir",
    years: "С 2010 · Fiat 500 / Panda", redline: 6500,
  },
  {
    cylinders: 3, layout: "I", aspiration: "natural", name: "I3", subtitle: "Три цилиндра без турбины",
    engine: "Ford 1.0 Duratec Ti-VCT",
    description: "Компактный атмосферный трёхцилиндровый двигатель для малолитражных моделей Ford.",
    displacement: "999 см³", power: "65 л.с. (48 кВт)", torque: "Около 105 Н·м",
    angle: "Не применяется", valves: "12 · DOHC, Ti-VCT", induction: "Атмосферный, распределённый впрыск",
    cooling: "Жидкостное", fuel: "Бензин", models: "Ford Fiesta",
    years: "2012–2017 · Ford Fiesta", redline: 6500,
  },
  {
    cylinders: 3, layout: "I", aspiration: "turbo", name: "I3 Turbo", subtitle: "Компактный турбомотор",
    engine: "Ford 1.0 EcoBoost",
    description: "Литровый трёхцилиндровый двигатель с турбонаддувом и непосредственным впрыском.",
    displacement: "999 см³", power: "125 л.с. (92 кВт)", torque: "170 Н·м",
    angle: "Не применяется", valves: "12 · DOHC, Ti-VCT", induction: "Турбонаддув, непосредственный впрыск",
    cooling: "Жидкостное", fuel: "Бензин", models: "Ford Fiesta; Ford Focus",
    years: "С 2012 · Fiesta / Focus", redline: 6500,
  },
  {
    cylinders: 4, layout: "I", aspiration: "natural", name: "I4", subtitle: "Атмосферная «четвёрка»",
    engine: "Honda K20A2",
    description: "Высокооборотный атмосферный двигатель семейства K20 с системой изменения фаз VTEC.",
    displacement: "1 998 см³", power: "200 л.с. (147 кВт) при 7 400 об/мин", torque: "193 Н·м при 5 900 об/мин",
    angle: "Не применяется", valves: "16 · DOHC, VTEC", induction: "Атмосферный, распределённый впрыск",
    cooling: "Жидкостное", fuel: "Бензин", models: "Honda Civic Type R (EP3)",
    years: "2001–2005 · Civic Type R", redline: 8000,
  },
  {
    cylinders: 4, layout: "I", aspiration: "turbo", name: "I4 Turbo", subtitle: "Турбированная «четвёрка»",
    engine: "Volkswagen EA888 Gen 3",
    description: "Широко применяемый бензиновый двигатель с турбонаддувом и непосредственным впрыском.",
    displacement: "1 984 см³", power: "220 л.с. (162 кВт)", torque: "350 Н·м",
    angle: "Не применяется", valves: "16 · DOHC", induction: "Турбонаддув, непосредственный впрыск",
    cooling: "Жидкостное", fuel: "Бензин", models: "Volkswagen Golf GTI (Mk7)",
    years: "2013–2017 · Golf GTI", redline: 6500,
  },
  {
    cylinders: 5, layout: "I", aspiration: "natural", name: "I5", subtitle: "Редкая атмосферная «пятёрка»",
    engine: "Volvo B5254S",
    description: "Атмосферный пятицилиндровый двигатель Volvo с характерным неравномерным интервалом вспышек.",
    displacement: "2 435 см³", power: "170 л.с. (125 кВт)", torque: "220 Н·м",
    angle: "Не применяется", valves: "20 · DOHC", induction: "Атмосферный, распределённый впрыск",
    cooling: "Жидкостное", fuel: "Бензин", models: "Volvo 850 2.5 20V",
    years: "1991–1996 · Volvo 850", redline: 6500,
  },
  {
    cylinders: 5, layout: "I", aspiration: "turbo", name: "I5 Turbo", subtitle: "Турбированная «пятёрка»",
    engine: "Volvo B5234T",
    description: "Турбированный пятицилиндровый двигатель, известный по спортивным версиям Volvo 850.",
    displacement: "2 319 см³", power: "225 л.с. (166 кВт)", torque: "300 Н·м",
    angle: "Не применяется", valves: "20 · DOHC", induction: "Турбонаддув, распределённый впрыск",
    cooling: "Жидкостное", fuel: "Бензин", models: "Volvo 850 T-5",
    years: "1993–1996 · Volvo 850 T-5", redline: 6500,
  },
  {
    cylinders: 6, layout: "I", aspiration: "natural", name: "I6", subtitle: "Рядная атмосферная «шестёрка»",
    engine: "BMW M54B30",
    description: "Атмосферный рядный шестицилиндровый мотор с плавной работой и системой Double VANOS.",
    displacement: "2 979 см³", power: "231 л.с. (170 кВт)", torque: "300 Н·м",
    angle: "Не применяется", valves: "24 · DOHC, Double VANOS", induction: "Атмосферный, распределённый впрыск",
    cooling: "Жидкостное", fuel: "Бензин", models: "BMW 330i (E46)",
    years: "2000–2006 · BMW 3 Series", redline: 6500,
  },
  {
    cylinders: 6, layout: "I", aspiration: "turbo", name: "I6 Turbo", subtitle: "Современная турбированная «шестёрка»",
    engine: "BMW B58B30",
    description: "Рядный шестицилиндровый двигатель с турбонаддувом и непосредственным впрыском.",
    displacement: "2 998 см³", power: "340 л.с. (250 кВт)", torque: "450 Н·м",
    angle: "Не применяется", valves: "24 · DOHC, Double VANOS", induction: "Турбонаддув, непосредственный впрыск",
    cooling: "Жидкостное", fuel: "Бензин", models: "BMW M240i (F22)",
    years: "С 2016 · BMW 2 Series", redline: 7000,
  },
  {
    cylinders: 7, layout: "I", aspiration: "natural", name: "I7", subtitle: "Редкая / экспериментальная схема",
    engine: "Рядный семицилиндровый I7",
    description: "Серийных автомобильных рядных семицилиндровых двигателей практически нет. Карточка показывает учебную компоновку без вымышленных характеристик.",
    displacement: "Нет серийных данных", power: "Нет серийных данных", torque: "Нет серийных данных",
    angle: "Не применяется", valves: "Зависит от проекта", induction: "Без турбонаддува · учебный вариант",
    cooling: "Зависит от проекта", fuel: "Не задано", models: "Серийных автомобильных моделей нет",
    years: "Экспериментальная / учебная схема", redline: 3500, exampleTag: "БЕЗ СЕРИЙНЫХ ПРИМЕРОВ",
  },
  {
    cylinders: 7, layout: "I", aspiration: "turbo", name: "I7 Turbo", subtitle: "Редкая / экспериментальная схема",
    engine: "Рядный семицилиндровый I7 с турбонаддувом",
    description: "Серийных автомобильных I7 Turbo практически нет. Учебная конфигурация; подтверждённых характеристик и серийных автомобилей нет.",
    displacement: "Нет серийных данных", power: "Нет серийных данных", torque: "Нет серийных данных",
    angle: "Не применяется", valves: "Зависит от проекта", induction: "Турбонаддув · учебный вариант",
    cooling: "Зависит от проекта", fuel: "Не задано", models: "Серийных автомобильных моделей нет",
    years: "Экспериментальная / учебная схема", redline: 3500, exampleTag: "БЕЗ СЕРИЙНЫХ ПРИМЕРОВ",
  },
];

const engines = [
  ...inlineEngines,
  ...vEngines.map((engine) => ({
    ...engine,
    layout: "V",
    aspiration: "natural",
  })),
];

const grid = document.querySelector("#engine-grid");
const search = document.querySelector("#engine-search");
const layoutFilter = document.querySelector("#filter-layout");
const cylindersFilter = document.querySelector("#filter-cylinders");
const inductionFilter = document.querySelector("#filter-induction");
const countLabel = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
let audioContext;
let activeAudio = null;

function diagramSvg(engine) {
  if (engine.layout === "I") {
    const spacing = Math.min(34, 220 / engine.cylinders);
    const start = 150 - spacing * (engine.cylinders - 1) / 2;
    const pistons = Array.from({ length: engine.cylinders }, (_, i) => {
      const x = start + spacing * i;
      return `<rect class="diagram-piston" x="${x - 7}" y="42" width="14" height="36" rx="2"/><path class="diagram-rod" d="M${x} 78v20"/>`;
    }).join("");
    return `<svg class="diagram" viewBox="0 0 300 160" role="img" aria-label="Схема рядного двигателя ${engine.cylinders} цилиндра">
      <path class="diagram-bank" d="M20 34h260v50H20z"/>
      ${pistons}
      <path class="diagram-crank" d="M26 104h248"/>
      <text class="diagram-label" x="12" y="22">ОДИН РЯД · ${engine.cylinders} ЦИЛИНДРОВ</text>
      <text class="diagram-label" x="105" y="126">КОЛЕНВАЛ</text>
    </svg>`;
  }

  const cylinders = engine.cylinders;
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

function exteriorSvg(engine) {
  const cylinders = engine.cylinders;
  const bolts = Array.from({ length: Math.min(cylinders, 12) }, (_, i) => {
    const x = 83 + (i % 6) * 25;
    const y = i < 6 ? 53 : 70;
    return `<circle class="exterior-bolt" cx="${x}" cy="${y}" r="2"/>`;
  }).join("");
  return `<svg class="diagram" viewBox="0 0 300 160" role="img" aria-label="Условный внешний вид ${engine.name}">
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
    ["Компоновка", engine.layout === "I" ? "Рядная" : "V-образная"],
    ["Тип наддува", engine.aspiration === "turbo" ? "Турбонаддув" : "Без турбонаддува"],
    ["Развал блоков", engine.angle],
    ["ГРМ / клапаны", engine.valves],
    ["Наддув / впуск", engine.induction],
    ["Охлаждение", engine.cooling],
    ["Топливо", engine.fuel],
    ["Автомобили", engine.models],
    ["Годы выпуска", engine.years],
  ].map(([label, value]) => specItem(label, value)).join("");

  return `<details class="engine-card" data-cylinders="${engine.cylinders}" data-layout="${engine.layout}" data-aspiration="${engine.aspiration}" data-search="${`${engine.name} ${engine.engine} ${engine.subtitle} ${engine.models}`.toLowerCase()}">
    <summary class="card-summary">
      <span class="card-topline"><span class="card-number">АРХИТЕКТУРА / ${String(index + 1).padStart(2, "0")}</span><span class="card-type">${engine.layout === "I" ? "РЯДНЫЙ" : "V-ОБРАЗНЫЙ"} · ${engine.aspiration === "turbo" ? "ТУРБО" : "АТМОСФЕРНЫЙ"}</span></span>
      <span class="card-title-row"><span class="card-title">${engine.name}<small>${engine.subtitle}</small></span><span class="card-open" aria-hidden="true">+</span></span>
    </summary>
    <div class="card-detail">
      <div class="detail-intro"><div><h3>${engine.engine}</h3><p>${engine.description}</p></div><span class="example-tag">${engine.exampleTag ?? "СЕРИЙНЫЙ ПРИМЕР"}</span></div>
      <div class="spec-grid">${specs}</div>
      <div class="details-visuals">
        <div class="visual-panel"><div class="visual-title">Схема компоновки <span>01 / СХЕМА</span></div>${diagramSvg(engine)}</div>
        <div class="visual-panel"><div class="visual-title">Внешний вид <span>02 / ЭСКИЗ</span></div>${exteriorSvg(engine)}</div>
      </div>
      <div class="audio-box" data-audio="${engine.cylinders}">
        <div class="audio-top">
          <div><div class="audio-title">Звуковая симуляция ${engine.name}</div><div class="audio-caption">ГЕНЕРАЦИЯ В БРАУЗЕРЕ · ДЕМО ДИАПАЗОН ДО ${engine.redline.toLocaleString("ru-RU")} ОБ/МИН</div></div>
          <div class="audio-controls">
            <button class="play-button" type="button" aria-label="Запустить звуковую симуляцию ${engine.name}" aria-pressed="false">▶</button>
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
    const matchesLayout = layoutFilter.value === "all" || card.dataset.layout === layoutFilter.value;
    const matchesCylinders = cylindersFilter.value === "all" || card.dataset.cylinders === cylindersFilter.value;
    const matchesInduction = inductionFilter.value === "all" || card.dataset.aspiration === inductionFilter.value;
    const matchesSearch = !query || card.dataset.search.includes(query);
    card.hidden = !(matchesLayout && matchesCylinders && matchesInduction && matchesSearch);
    if (!card.hidden) visible++;
  }
  countLabel.textContent = `${String(visible).padStart(2, "0")} / ${String(engines.length).padStart(2, "0")} ДВИГАТЕЛЕЙ`;
  emptyState.hidden = visible > 0;
}

layoutFilter.addEventListener("change", updateCards);
cylindersFilter.addEventListener("change", updateCards);
inductionFilter.addEventListener("change", updateCards);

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
