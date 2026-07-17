(() => {
  "use strict";

  /* ----------------------------------------------------------
     Data: questions (score 1 = muy conservador, 5 = muy agresivo)
     ---------------------------------------------------------- */
  const QUESTIONS = [
    {
      text: "¿Cuál es tu edad?",
      options: [
        "Más de 55 años",
        "46 a 55 años",
        "36 a 45 años",
        "25 a 35 años",
        "Menos de 25 años",
      ],
    },
    {
      text: "¿Por cuánto tiempo planeas mantener tu dinero invertido antes de necesitarlo?",
      options: [
        "Menos de 1 año",
        "Entre 1 y 3 años",
        "Entre 3 y 5 años",
        "Entre 5 y 10 años",
        "Más de 10 años",
      ],
    },
    {
      text: "¿Cuál es tu principal objetivo al invertir?",
      options: [
        "Preservar mi capital, no perder dinero",
        "Generar ingresos estables y predecibles",
        "Balancear crecimiento y seguridad",
        "Hacer crecer mi patrimonio a largo plazo",
        "Maximizar el rendimiento, acepto riesgo alto",
      ],
    },
    {
      text: "¿Cuánta experiencia tienes invirtiendo en mercados financieros?",
      options: [
        "Ninguna, nunca he invertido",
        "Poca, solo cuentas de ahorro o CDT",
        "Algo, he invertido en fondos o acciones",
        "Moderada, invierto con regularidad",
        "Amplia, entiendo bien distintos activos y riesgos",
      ],
    },
    {
      text: "Si tu portafolio cayera 20% en un mes, ¿qué harías?",
      options: [
        "Vendería todo de inmediato",
        "Vendería una parte para reducir el riesgo",
        "Esperaría y observaría antes de actuar",
        "No haría nada, entiendo que es normal",
        "Compraría más, aprovechando el precio bajo",
      ],
    },
    {
      text: "¿Qué porcentaje de tus ingresos mensuales puedes destinar a invertir sin afectar tus gastos esenciales?",
      options: [
        "Menos del 5%",
        "Entre 5% y 10%",
        "Entre 10% y 20%",
        "Entre 20% y 30%",
        "Más del 30%",
      ],
    },
    {
      text: "¿Tienes un fondo de emergencia (ahorro líquido para cubrir gastos si algo imprevisto ocurre)?",
      options: [
        "No tengo nada ahorrado",
        "Tengo cubierto menos de 1 mes de gastos",
        "Tengo cubierto entre 1 y 3 meses",
        "Tengo cubierto entre 3 y 6 meses",
        "Tengo cubierto más de 6 meses",
      ],
    },
    {
      text: "¿Cómo describirías tu conocimiento sobre instrumentos financieros (acciones, bonos, ETFs, etc.)?",
      options: ["Nulo", "Básico", "Intermedio", "Avanzado", "Experto"],
    },
    {
      text: "¿Qué tan estable es tu fuente de ingresos actual?",
      options: [
        "Muy inestable o variable",
        "Algo inestable",
        "Estable, pero es mi única fuente",
        "Estable, con más de una fuente",
        "Muy estable y diversificada",
      ],
    },
    {
      text: "Si tuvieras que elegir, ¿qué prefieres?",
      options: [
        "Seguridad total, aunque gane poco",
        "Más seguridad que crecimiento",
        "Un equilibrio entre ambos",
        "Más crecimiento que seguridad",
        "Máximo crecimiento, aunque implique alta volatilidad",
      ],
    },
  ];

  /* ----------------------------------------------------------
     Data: profiles, allocation and illustrative instruments
     ---------------------------------------------------------- */
  const CASH_INSTRUMENTS = [
    { name: "Cuenta de ahorros de alto rendimiento" },
    { name: "Fondo del mercado monetario" },
    { name: "CDT a corto plazo (menor a 3 meses)" },
  ];

  const PROFILES = [
    {
      id: "conservador",
      max: 17,
      title: "Conservador",
      desc:
        "Priorizas la protección de tu capital por encima del crecimiento. Prefieres inversiones estables y predecibles, incluso si eso implica rendimientos más moderados. Es un perfil natural si tu horizonte de tiempo es corto o si una caída fuerte del mercado te generaría mucha ansiedad.",
      allocation: { rv: 20, rf: 60, alt: 5, cash: 15 },
      instruments: {
        rv: [
          { name: "ETF de dividendos “aristócratas”", ticker: "NOBL" },
          { name: "Johnson & Johnson", ticker: "JNJ" },
          { name: "Procter & Gamble", ticker: "PG" },
        ],
        rf: [
          { name: "ETF bonos del tesoro a corto plazo", ticker: "SHY" },
          { name: "ETF bonos agregados", ticker: "BND" },
          { name: "CDT o certificados a plazo fijo" },
        ],
        alt: [{ name: "ETF de oro físico, como cobertura pequeña", ticker: "GLD" }],
        cash: CASH_INSTRUMENTS,
      },
    },
    {
      id: "moderado-conservador",
      max: 25,
      title: "Moderado-Conservador",
      desc:
        "Buscas cierto crecimiento sin exponerte a demasiada volatilidad. Estás dispuesto a asumir riesgo moderado en una porción de tu portafolio, manteniendo una base sólida en instrumentos de menor riesgo.",
      allocation: { rv: 35, rf: 45, alt: 8, cash: 12 },
      instruments: {
        rv: [
          { name: "ETF S&P 500", ticker: "VOO" },
          { name: "Microsoft", ticker: "MSFT" },
          { name: "Visa", ticker: "V" },
        ],
        rf: [
          { name: "ETF bonos agregados", ticker: "BND" },
          { name: "Bonos corporativos grado de inversión" },
        ],
        alt: [
          { name: "ETF de oro físico", ticker: "GLD" },
          { name: "ETF inmobiliario (REITs), posición pequeña", ticker: "VNQ" },
        ],
        cash: CASH_INSTRUMENTS,
      },
    },
    {
      id: "moderado",
      max: 33,
      title: "Moderado (Balanceado)",
      desc:
        "Buscas un equilibrio entre crecimiento y seguridad. Puedes tolerar fluctuaciones normales del mercado a cambio de un potencial de retorno superior en el largo plazo.",
      allocation: { rv: 50, rf: 30, alt: 12, cash: 8 },
      instruments: {
        rv: [
          { name: "ETF S&P 500", ticker: "VOO" },
          { name: "Apple", ticker: "AAPL" },
          { name: "ETF mercados internacionales", ticker: "VXUS" },
        ],
        rf: [
          { name: "ETF bonos agregados", ticker: "AGG" },
          { name: "ETF bonos globales", ticker: "BNDX" },
        ],
        alt: [
          { name: "ETF inmobiliario (REITs)", ticker: "VNQ" },
          { name: "ETF de oro físico", ticker: "GLD" },
        ],
        cash: CASH_INSTRUMENTS,
      },
    },
    {
      id: "moderado-agresivo",
      max: 41,
      title: "Moderado-Agresivo",
      desc:
        "Tu prioridad es hacer crecer tu patrimonio y tienes un horizonte de tiempo amplio. Aceptas una volatilidad considerable porque entiendes que los mercados tienden a recuperarse con el tiempo.",
      allocation: { rv: 65, rf: 15, alt: 15, cash: 5 },
      instruments: {
        rv: [
          { name: "ETF Nasdaq-100", ticker: "QQQ" },
          { name: "Nvidia", ticker: "NVDA" },
          { name: "Amazon", ticker: "AMZN" },
        ],
        rf: [
          { name: "ETF bonos agregados, menor peso", ticker: "AGG" },
          { name: "ETF bonos high-yield, posición pequeña", ticker: "HYG" },
        ],
        alt: [
          { name: "ETF inmobiliario (REITs)", ticker: "VNQ" },
          { name: "Bitcoin, posición pequeña", ticker: "BTC" },
        ],
        cash: CASH_INSTRUMENTS,
      },
    },
    {
      id: "agresivo",
      max: 50,
      title: "Agresivo",
      desc:
        "Buscas maximizar el crecimiento de tu capital y estás dispuesto a asumir alta volatilidad a cambio de mayor potencial de retorno. Sueles tener un horizonte de inversión largo y algo de experiencia previa en los mercados.",
      allocation: { rv: 80, rf: 5, alt: 12, cash: 3 },
      instruments: {
        rv: [
          { name: "ARK Innovation ETF (alto crecimiento)", ticker: "ARKK" },
          { name: "Tesla", ticker: "TSLA" },
          { name: "ETF mercados emergentes", ticker: "EEM" },
        ],
        rf: [{ name: "ETF bonos high-yield, posición mínima", ticker: "HYG" }],
        alt: [
          { name: "Bitcoin", ticker: "BTC" },
          { name: "Ethereum", ticker: "ETH" },
          { name: "Fondos de capital de riesgo / private equity" },
        ],
        cash: CASH_INSTRUMENTS,
      },
    },
  ];

  const ASSET_META = {
    rv:   { name: "Renta Variable (Acciones)",     color: "var(--series-rv)",   desc: "Empresas y fondos de acciones, el motor de crecimiento del portafolio." },
    rf:   { name: "Renta Fija (Bonos)",            color: "var(--series-rf)",   desc: "Bonos gubernamentales y corporativos, aportan estabilidad e ingresos." },
    alt:  { name: "Alternativos",                  color: "var(--series-alt)", desc: "Oro, bienes raíces (REITs), criptoactivos y otras coberturas o apuestas de mayor riesgo." },
    cash: { name: "Efectivo / Liquidez",           color: "var(--series-cash)", desc: "Dinero disponible de inmediato para emergencias u oportunidades." },
  };

  /* ---------------------------------------------------------- */

  const state = {
    current: 0,
    answers: new Array(QUESTIONS.length).fill(null),
  };

  const quizBody = document.getElementById("quiz-body");
  const stepLabel = document.getElementById("quiz-step-label");
  const percentLabel = document.getElementById("quiz-percent-label");
  const progressFill = document.getElementById("progress-fill");
  const backBtn = document.getElementById("back-btn");
  const nextBtn = document.getElementById("next-btn");
  const startBtn = document.getElementById("start-btn");
  const retakeBtn = document.getElementById("retake-btn");
  const quizSection = document.getElementById("quiz-section");
  const resultsSection = document.getElementById("results-section");

  function renderQuestion() {
    const qIndex = state.current;
    const q = QUESTIONS[qIndex];

    stepLabel.textContent = `Pregunta ${qIndex + 1} de ${QUESTIONS.length}`;
    const pct = Math.round(((qIndex + 1) / QUESTIONS.length) * 100);
    percentLabel.textContent = `${pct}%`;
    progressFill.style.width = `${pct}%`;

    const block = document.createElement("div");
    block.className = "question-block";

    const title = document.createElement("p");
    title.className = "question-title";
    title.textContent = q.text;
    block.appendChild(title);

    const list = document.createElement("div");
    list.className = "option-list";

    q.options.forEach((label, i) => {
      const score = i + 1;
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "option-card";
      if (state.answers[qIndex] === score) opt.classList.add("selected");

      const marker = document.createElement("span");
      marker.className = "option-marker";
      opt.appendChild(marker);

      const text = document.createElement("span");
      text.textContent = label;
      opt.appendChild(text);

      opt.addEventListener("click", () => {
        state.answers[qIndex] = score;
        list.querySelectorAll(".option-card").forEach((el) => el.classList.remove("selected"));
        opt.classList.add("selected");
        nextBtn.disabled = false;
        nextBtn.textContent = qIndex === QUESTIONS.length - 1 ? "Ver resultados" : "Siguiente";
      });

      list.appendChild(opt);
    });

    block.appendChild(list);
    quizBody.innerHTML = "";
    quizBody.appendChild(block);

    backBtn.style.visibility = qIndex === 0 ? "hidden" : "visible";
    nextBtn.disabled = state.answers[qIndex] === null;
    nextBtn.textContent = qIndex === QUESTIONS.length - 1 ? "Ver resultados" : "Siguiente";
  }

  backBtn.addEventListener("click", () => {
    if (state.current > 0) {
      state.current -= 1;
      renderQuestion();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (state.answers[state.current] === null) return;
    if (state.current < QUESTIONS.length - 1) {
      state.current += 1;
      renderQuestion();
    } else {
      showResults();
    }
  });

  startBtn.addEventListener("click", () => {
    quizSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  retakeBtn.addEventListener("click", () => {
    state.current = 0;
    state.answers.fill(null);
    resultsSection.hidden = true;
    quizSection.hidden = false;
    renderQuestion();
    quizSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------------------------------------------------------- */

  function computeProfile() {
    const score = state.answers.reduce((sum, v) => sum + v, 0);
    const profile = PROFILES.find((p) => score <= p.max) || PROFILES[PROFILES.length - 1];
    return { score, profile };
  }

  function buildDonut(allocation) {
    const circumference = 2 * Math.PI * 80;
    const order = ["rv", "rf", "alt", "cash"];
    const segIds = { rv: "seg-rv", rf: "seg-rf", alt: "seg-alt", cash: "seg-cash" };

    let cumulative = 0;
    order.forEach((key) => {
      const pct = allocation[key];
      const len = (circumference * pct) / 100;
      const el = document.getElementById(segIds[key]);
      el.style.strokeDasharray = `${len} ${circumference - len}`;
      el.style.strokeDashoffset = `${-((circumference * cumulative) / 100)}`;
      cumulative += pct;
    });
  }

  function buildLegend(allocation) {
    const legend = document.getElementById("legend");
    legend.innerHTML = "";
    ["rv", "rf", "alt", "cash"].forEach((key) => {
      const li = document.createElement("li");
      const swatch = document.createElement("span");
      swatch.className = "legend-swatch";
      swatch.style.background = ASSET_META[key].color;
      const name = document.createElement("span");
      name.className = "legend-name";
      name.textContent = ASSET_META[key].name;
      const pct = document.createElement("span");
      pct.className = "legend-pct";
      pct.textContent = `${allocation[key]}%`;
      li.append(swatch, name, pct);
      legend.appendChild(li);
    });
  }

  function buildAllocCards(profile) {
    const container = document.getElementById("alloc-cards");
    container.innerHTML = "";
    ["rv", "rf", "alt", "cash"].forEach((key) => {
      const meta = ASSET_META[key];
      const pct = profile.allocation[key];
      const items = profile.instruments[key];

      const card = document.createElement("div");
      card.className = "alloc-card";

      const head = document.createElement("div");
      head.className = "alloc-card-head";
      const swatch = document.createElement("span");
      swatch.className = "alloc-card-swatch";
      swatch.style.background = meta.color;
      const name = document.createElement("span");
      name.className = "alloc-card-name";
      name.textContent = meta.name;
      const pctEl = document.createElement("span");
      pctEl.className = "alloc-card-pct";
      pctEl.textContent = `${pct}%`;
      head.append(swatch, name, pctEl);

      const desc = document.createElement("p");
      desc.className = "alloc-card-desc";
      desc.textContent = meta.desc;

      const ul = document.createElement("ul");
      ul.className = "instrument-list";
      items.forEach((item) => {
        const li = document.createElement("li");
        if (item.ticker) {
          const tick = document.createElement("span");
          tick.className = "ticker";
          tick.textContent = item.ticker;
          li.appendChild(tick);
        }
        const span = document.createElement("span");
        span.textContent = item.name;
        li.appendChild(span);
        ul.appendChild(li);
      });

      card.append(head, desc, ul);
      container.appendChild(card);
    });
  }

  function showResults() {
    const { score, profile } = computeProfile();

    document.getElementById("result-title").textContent = `Perfil ${profile.title}`;
    document.getElementById("result-desc").textContent = profile.desc;
    document.getElementById("donut-center-value").textContent = profile.title;
    document.getElementById("risk-score-text").textContent = score;

    const minScore = QUESTIONS.length * 1;
    const maxScore = QUESTIONS.length * 5;
    const pct = ((score - minScore) / (maxScore - minScore)) * 100;
    document.getElementById("risk-gauge-marker").style.left = `${pct}%`;
    document.getElementById("risk-gauge-fill").style.width = `${100 - pct}%`;

    buildDonut(profile.allocation);
    buildLegend(profile.allocation);
    buildAllocCards(profile);

    quizSection.hidden = true;
    resultsSection.hidden = false;
    resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------------------------------------------------------- */

  document.getElementById("year").textContent = new Date().getFullYear();
  renderQuestion();
})();
