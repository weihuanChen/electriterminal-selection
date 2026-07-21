import { calculateStud, calculateWire, createCopyText, parseSelectionText, searchInsulationTypes, searchTerminalTypes } from "./calculators.js";
import { EXAMPLES } from "./data.js";

const modeLabels = {
  wire: {
    label: "Wire size",
    placeholder: "AWG 10 or 8 mm2",
    emptyTitle: "Wire reference",
    emptyText: "AWG / mm2 / color / current."
  },
  stud: {
    label: "Stud or hole",
    placeholder: "#10, M6, or 10.5 mm hole",
    emptyTitle: "Stud reference",
    emptyText: "Stud / hole / inch / metric."
  },
  type: {
    label: "Terminal type",
    placeholder: "ring, FD, spade",
    emptyTitle: "Type reference",
    emptyText: "Family / code / dimension references."
  },
  insulation: {
    label: "Insulation code",
    placeholder: "NYD, D, vinyl",
    emptyTitle: "Insulation reference",
    emptyText: "Code / material / crimp structure."
  }
};

let currentMode = "wire";
let pendingSelection = "";

const queryInput = document.querySelector("#queryInput");
const queryLabel = document.querySelector("#queryLabel");
const resultPane = document.querySelector("#resultPane");
const exampleChips = document.querySelector("#exampleChips");
const clearButton = document.querySelector("#clearButton");
const pasteSelectionButton = document.querySelector("#pasteSelectionButton");
const resultTemplate = document.querySelector("#resultTemplate");

init();

function init() {
  document.querySelectorAll(".mode-tab").forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  });

  queryInput.addEventListener("input", () => {
    renderResults();
    chrome.storage.local.set({ lastQuery: queryInput.value, lastMode: currentMode });
  });

  clearButton.addEventListener("click", () => {
    queryInput.value = "";
    chrome.storage.local.remove(["pendingSelection", "lastQuery"]);
    pendingSelection = "";
    pasteSelectionButton.hidden = true;
    renderResults();
    queryInput.focus();
  });

  pasteSelectionButton.addEventListener("click", () => {
    queryInput.value = pendingSelection;
    renderAutoDetectedSelection(pendingSelection);
  });

  document.querySelectorAll(".link-button").forEach((button) => {
    button.addEventListener("click", () => chrome.tabs.create({ url: button.dataset.url }));
  });

  chrome.storage.local.get(["pendingSelection", "lastQuery", "lastMode"], (state) => {
    if (state.lastMode && modeLabels[state.lastMode]) {
      currentMode = state.lastMode;
    }

    setMode(currentMode, { keepInput: true });

    if (state.pendingSelection) {
      pendingSelection = state.pendingSelection;
      pasteSelectionButton.hidden = false;
      queryInput.value = state.pendingSelection;
      chrome.storage.local.remove("pendingSelection");
      renderAutoDetectedSelection(state.pendingSelection);
      return;
    }

    if (state.lastQuery) {
      queryInput.value = state.lastQuery;
    }

    renderResults();
  });
}

function setMode(mode, options = {}) {
  currentMode = modeLabels[mode] ? mode : "wire";

  document.querySelectorAll(".mode-tab").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mode === currentMode);
  });

  queryLabel.textContent = modeLabels[currentMode].label;
  queryInput.placeholder = modeLabels[currentMode].placeholder;
  renderChips();

  if (!options.keepInput) {
    queryInput.value = "";
  }

  chrome.storage.local.set({ lastMode: currentMode });
  renderResults();
}

function renderChips() {
  exampleChips.replaceChildren();
  for (const example of EXAMPLES[currentMode]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.textContent = example;
    button.addEventListener("click", () => {
      queryInput.value = example;
      renderResults();
      chrome.storage.local.set({ lastQuery: example, lastMode: currentMode });
    });
    exampleChips.append(button);
  }
}

function renderResults() {
  const query = queryInput.value.trim();
  if (!query) {
    renderEmptyState();
    return;
  }

  const results = getModeResults(currentMode, query);
  renderResultList(results, query);
}

function renderAutoDetectedSelection(text) {
  const parsed = parseSelectionText(text);
  const results = [
    ...parsed.wire,
    ...parsed.stud,
    ...parsed.terminal.slice(0, 2),
    ...parsed.insulation.slice(0, 2)
  ];

  renderResultList(results, text, {
    emptyTitle: "No recognized values",
    emptyText: "Try a direct AWG, mm2, stud, terminal type, or insulation code query."
  });
}

function getModeResults(mode, query) {
  if (mode === "wire") {
    return calculateWire(query);
  }

  if (mode === "stud") {
    return calculateStud(query);
  }

  if (mode === "type") {
    return searchTerminalTypes(query);
  }

  if (mode === "insulation") {
    return searchInsulationTypes(query);
  }

  return [];
}

function renderResultList(results, query, emptyOverride = {}) {
  resultPane.replaceChildren();

  if (!results.length) {
    resultPane.append(
      createNotice(
        emptyOverride.emptyTitle || "No match",
        emptyOverride.emptyText || `No reference data matched "${query}".`,
        "warning"
      )
    );
    return;
  }

  for (const result of results) {
    if (result.kind === "notice") {
      resultPane.append(createNotice(result.title, result.message, result.level));
      continue;
    }

    resultPane.append(createResultCard(result));
  }
}

function renderEmptyState() {
  resultPane.replaceChildren();
  const state = document.createElement("section");
  state.className = "empty-state";
  state.innerHTML = `<h2>${modeLabels[currentMode].emptyTitle}</h2><p>${modeLabels[currentMode].emptyText}</p>`;
  resultPane.append(state);
}

function createNotice(title, message, level = "") {
  const section = document.createElement("section");
  section.className = `notice-state ${level}`.trim();
  const h2 = document.createElement("h2");
  h2.textContent = title;
  const p = document.createElement("p");
  p.textContent = message;
  section.append(h2, p);
  return section;
}

function createResultCard(result) {
  const fragment = resultTemplate.content.cloneNode(true);
  const card = fragment.querySelector(".result-card");
  const eyebrow = fragment.querySelector(".eyebrow");
  const title = fragment.querySelector("h2");
  const metrics = fragment.querySelector(".metric-grid");
  const note = fragment.querySelector(".result-note");
  const copyButton = fragment.querySelector(".copy-button");

  eyebrow.textContent = result.eyebrow;
  title.textContent = result.title;

  for (const metric of result.metrics) {
    const wrapper = document.createElement("div");
    wrapper.className = "metric";

    const dt = document.createElement("dt");
    dt.textContent = metric.label;

    const dd = document.createElement("dd");
    if (metric.swatch) {
      const swatch = document.createElement("span");
      swatch.className = `swatch swatch-${metric.swatch}`;
      swatch.setAttribute("aria-hidden", "true");
      dd.append(swatch);
    }
    dd.append(document.createTextNode(metric.value));

    wrapper.append(dt, dd);
    metrics.append(wrapper);
  }

  note.textContent = result.note;

  copyButton.addEventListener("click", async () => {
    const copyText = createCopyText(result);
    await navigator.clipboard.writeText(copyText);
    copyButton.classList.add("is-copied");
    copyButton.textContent = "Copied";
    window.setTimeout(() => {
      copyButton.classList.remove("is-copied");
      copyButton.textContent = "Copy";
    }, 1100);
  });

  return card;
}
