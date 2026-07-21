import { INSULATION_TYPES, STUD_SIZES, TERMINAL_TYPES, WIRE_RANGES } from "./data.js";

const MM_PER_INCH = 25.4;

export function normalizeQuery(query) {
  return String(query ?? "")
    .trim()
    .replace(/平方毫米/g, "mm2")
    .replace(/㎟/g, "mm2")
    .replace(/mm²/gi, "mm2")
    .replace(/\s+/g, " ");
}

export function calculateWire(query) {
  const normalized = normalizeQuery(query);
  if (!normalized) {
    return [];
  }

  const awg = extractAwg(normalized);
  if (awg) {
    return WIRE_RANGES.filter((range) => range.awg.toLowerCase() === awg.toLowerCase()).map(formatWireResult);
  }

  const mm2 = extractMm2(normalized);
  if (mm2 == null) {
    return [];
  }

  const matches = WIRE_RANGES.filter((range) => mm2 >= range.minMm2 && mm2 <= range.maxMm2);
  if (matches.length === 0) {
    return [
      {
        kind: "notice",
        level: "warning",
        title: "Out of stable wire table",
        message:
          mm2 >= 76.28
            ? "Large-conductor tail ranges are excluded from the main selection table pending data review."
            : "No stable wire-size interval matched this value. Confirm against the product specification sheet."
      }
    ];
  }

  return matches
    .sort((a, b) => Math.abs(center(a) - mm2) - Math.abs(center(b) - mm2))
    .map((range) => {
      const result = formatWireResult(range);
      const isBoundary = mm2 === range.minMm2 || mm2 === range.maxMm2;
      if (isBoundary) {
        result.note = appendNote(result.note, "Boundary match.");
      }
      return result;
    });
}

export function calculateStud(query) {
  const normalized = normalizeQuery(query);
  if (!normalized) {
    return [];
  }

  const direct = findDirectStud(normalized);
  if (direct) {
    return [formatStudResult(direct)];
  }

  const holeMm = extractHoleMm(normalized);
  if (holeMm != null) {
    const byHole = nearestBy(STUD_SIZES, "holeMm", holeMm);
    return [formatStudResult(byHole, holeMm === byHole.holeMm ? "" : "Nearest hole-size match.")];
  }

  const metric = extractMetricStud(normalized);
  if (metric != null) {
    const byMetric = nearestBy(STUD_SIZES, "studMm", metric);
    return [formatStudResult(byMetric, metric === byMetric.studMm ? "" : "Nearest metric stud match.")];
  }

  const inchValue = extractInchDecimal(normalized);
  if (inchValue != null) {
    const holeMmFromInch = inchValue * MM_PER_INCH;
    const byHole = nearestBy(STUD_SIZES, "holeMm", holeMmFromInch);
    return [formatStudResult(byHole, "Nearest inch hole-size match.")];
  }

  return [];
}

export function searchTerminalTypes(query) {
  const normalized = normalizeQuery(query).toLowerCase();
  if (!normalized) {
    return [];
  }

  const exactCodeMatches = TERMINAL_TYPES.filter((item) => item.code.toLowerCase() === normalized);
  if (exactCodeMatches.length) {
    const relatedCodeMatches = TERMINAL_TYPES.filter((item) => item.code.toLowerCase().startsWith(normalized));
    return uniqueBy([...exactCodeMatches, ...relatedCodeMatches], "code").map(formatTerminalResult);
  }

  const tokens = extractSearchTokens(normalized);
  return TERMINAL_TYPES.filter((item) => {
    const haystack = `${item.terminalType} ${item.code}`.toLowerCase();
    return haystack.includes(normalized) || tokens.some((token) => haystack.includes(token));
  }).map(formatTerminalResult);
}

export function searchInsulationTypes(query) {
  const normalized = normalizeQuery(query).toLowerCase();
  if (!normalized) {
    return [];
  }

  const exactCodeMatches = INSULATION_TYPES.filter((item) => item.code.toLowerCase() === normalized);
  if (exactCodeMatches.length) {
    return exactCodeMatches.map(formatInsulationResult);
  }

  const tokens = extractSearchTokens(normalized);
  return INSULATION_TYPES.filter((item) => {
    const haystack = `${item.crimpType} ${item.code} ${item.material}`.toLowerCase();
    return haystack.includes(normalized) || tokens.some((token) => haystack.includes(token));
  }).map(formatInsulationResult);
}

export function parseSelectionText(text) {
  const normalized = normalizeQuery(text);
  return {
    wire: calculateWire(normalized),
    stud: calculateStud(normalized),
    terminal: searchTerminalTypes(normalized),
    insulation: searchInsulationTypes(normalized)
  };
}

export function createCopyText(result) {
  if (!result || result.kind === "notice") {
    return "";
  }

  if (result.kind === "wire") {
    return `Reference selection: AWG ${result.raw.awg}, ${result.raw.minMm2}-${result.raw.maxMm2} mm2, ${result.raw.color} color code, max current ${result.raw.maxCurrentA} A. Confirm terminal form, insulation code, and product specification before final selection.`;
  }

  if (result.kind === "stud") {
    return `Stud/hole reference: ${result.raw.studInch} / ${result.raw.studMm.toFixed(1)} mm stud, ${result.raw.holeMm.toFixed(1)} mm (${result.raw.holeInch} inch) hole. Control clearance and confirm against the final terminal drawing.`;
  }

  if (result.kind === "terminal") {
    return `Terminal type reference: ${result.raw.terminalType}, code ${result.raw.code}, insulation reference ${result.raw.insulationCodeRef}, wire size reference ${result.raw.wireSizeRef}, size reference ${result.raw.sizeRef}, tongue width reference ${result.raw.tongueWidthRef}.`;
  }

  if (result.kind === "insulation") {
    return `Insulation reference: ${result.raw.code}, ${result.raw.crimpType}, material ${result.raw.material}, temperature rating ${result.raw.temperatureRating}. ${result.raw.note}`;
  }

  return "";
}

function formatWireResult(range) {
  const note = range.notes === "-" ? "Reference only. Confirm final terminal selection against the product specification sheet." : range.notes;
  return {
    kind: "wire",
    eyebrow: "Wire range",
    title: `AWG ${range.awg}`,
    metrics: [
      { label: "Wire range", value: `${range.minMm2}-${range.maxMm2} mm2` },
      { label: "Color code", value: range.color, swatch: range.color.toLowerCase() },
      { label: "Max current", value: `${range.maxCurrentA} A` },
      { label: "Match type", value: range.awg.includes("-") ? "Range" : "Single AWG" }
    ],
    note,
    raw: range
  };
}

function formatStudResult(stud, prefixNote = "") {
  return {
    kind: "stud",
    eyebrow: "Stud and hole",
    title: `${stud.studInch} / ${stud.studMm.toFixed(1)} mm`,
    metrics: [
      { label: "Stud size", value: stud.studInch },
      { label: "Stud metric", value: `${stud.studMm.toFixed(1)} mm` },
      { label: "Hole metric", value: `${stud.holeMm.toFixed(1)} mm` },
      { label: "Hole inch", value: `${stud.holeInch} inch` }
    ],
    note: appendNote(
      prefixNote,
      "Stud size is the fastener diameter; hole size is the terminal tongue opening."
    ),
    raw: stud
  };
}

function formatTerminalResult(item) {
  return {
    kind: "terminal",
    eyebrow: "Terminal type",
    title: `${item.terminalType} / ${item.code}`,
    metrics: [
      { label: "Code", value: item.code },
      { label: "Insulation ref", value: item.insulationCodeRef },
      { label: "Wire ref", value: item.wireSizeRef },
      { label: "Tongue ref", value: item.tongueWidthRef }
    ],
    note: "Use terminal form as the first filter before checking insulation, wire, and mounting dimensions.",
    raw: item
  };
}

function formatInsulationResult(item) {
  return {
    kind: "insulation",
    eyebrow: "Insulation code",
    title: `${item.code} / ${item.crimpType}`,
    metrics: [
      { label: "Code", value: item.code },
      { label: "Material", value: item.material },
      { label: "Temperature", value: item.temperatureRating },
      { label: "Crimp", value: item.crimpType.includes("Double") ? "Double" : "Single/Other" }
    ],
    note: item.note,
    raw: item
  };
}

function extractAwg(query) {
  const awgMatch = query.match(/\bawg\s*(\d+\/0|\d+\s*-\s*\d+|\d+)\b/i);
  if (awgMatch) {
    return awgMatch[1].replace(/\s+/g, "");
  }

  const reverseAwgMatch = query.match(/\b(\d+\/0|\d+\s*-\s*\d+|\d+)\s*awg\b/i);
  if (reverseAwgMatch) {
    return reverseAwgMatch[1].replace(/\s+/g, "");
  }

  const slashAwg = query.match(/\b\d+\/0\b/);
  if (slashAwg) {
    return slashAwg[0];
  }

  if (!hasMetricUnit(query)) {
    const plain = query.match(/^\s*(26-22|20|18|16|14|12|10|8|6|4|2)\s*$/i);
    if (plain) {
      return plain[1];
    }
  }

  return null;
}

function extractMm2(query) {
  const explicit = query.match(/(\d+(?:\.\d+)?)\s*(mm2|sq\.?\s*mm)\b/i);
  if (explicit) {
    return Number(explicit[1]);
  }

  if (!/awg|#|m\s*\d|inch|in\b|\/|hole|stud/i.test(query)) {
    const plain = query.match(/^\s*(\d+(?:\.\d+)?)\s*$/);
    if (plain) {
      return Number(plain[1]);
    }
  }

  return null;
}

function extractMetricStud(query) {
  const mSize = query.match(/\bm\s*(\d+(?:\.\d+)?)\b/i);
  if (mSize) {
    return Number(mSize[1]);
  }

  if (/hole|opening/i.test(query)) {
    return null;
  }

  const metric = query.match(/(\d+(?:\.\d+)?)\s*mm\b/i);
  if (metric && (/stud|bolt|screw/i.test(query) || query.trim() === metric[0].trim())) {
    return Number(metric[1]);
  }

  return null;
}

function extractHoleMm(query) {
  if (!/hole|opening/i.test(query)) {
    return null;
  }

  const metric = query.match(/(\d+(?:\.\d+)?)\s*mm\b/i);
  return metric ? Number(metric[1]) : null;
}

function extractInchDecimal(query) {
  const decimal = query.match(/(\d+(?:\.\d+)?)\s*(?:inch|in)\b/i);
  if (decimal) {
    return Number(decimal[1]);
  }

  const fraction = query.match(/\b(\d+)\/(\d+)(?:"|\s*(?:inch|in)\b)?/i);
  if (fraction) {
    return Number(fraction[1]) / Number(fraction[2]);
  }

  return null;
}

function findDirectStud(query) {
  const compact = query.toLowerCase().replace(/\s+/g, "");
  return STUD_SIZES.find((item) => {
    const inch = item.studInch.toLowerCase().replace(/\s+/g, "");
    const noQuote = inch.replace(/"/g, "");
    return compact.includes(inch) || compact.includes(noQuote);
  });
}

function nearestBy(items, key, target) {
  return [...items].sort((a, b) => Math.abs(a[key] - target) - Math.abs(b[key] - target))[0];
}

function center(range) {
  return (range.minMm2 + range.maxMm2) / 2;
}

function appendNote(first, second) {
  const cleanFirst = first && first !== "-" ? first.trim() : "";
  const cleanSecond = second && second !== "-" ? second.trim() : "";
  return [cleanFirst, cleanSecond].filter(Boolean).join(" ");
}

function hasMetricUnit(query) {
  return /mm2|sq\.?\s*mm|mm\b/i.test(query);
}

function uniqueBy(items, key) {
  const seen = new Set();
  return items.filter((item) => {
    const value = item[key];
    if (seen.has(value)) {
      return false;
    }
    seen.add(value);
    return true;
  });
}

function extractSearchTokens(query) {
  const stopwords = new Set([
    "awg",
    "cable",
    "for",
    "hole",
    "insulated",
    "insulation",
    "m",
    "mm",
    "mm2",
    "size",
    "stud",
    "terminal",
    "terminals",
    "the",
    "with"
  ]);

  return query
    .split(/[^a-z0-9/]+/i)
    .map((token) => token.trim().toLowerCase())
    .filter((token) => token.length > 1 && !stopwords.has(token) && !/^\d+$/.test(token));
}
