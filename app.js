// --- Music theory data ---
const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT_EQUIV = { "C#": "Db", "D#": "Eb", "F#": "Gb", "G#": "Ab", "A#": "Bb" };

// Scale definitions as interval patterns (semitones from root)
// Chord definitions — intervals from root in semitones
const CHORDS = {
  "Major":            { intervals: [0, 4, 7],         degrees: ["1", "3", "5"] },
  "Minor":            { intervals: [0, 3, 7],         degrees: ["1", "b3", "5"] },
  "Sus2":             { intervals: [0, 2, 7],         degrees: ["1", "2", "5"] },
  "Sus4":             { intervals: [0, 5, 7],         degrees: ["1", "4", "5"] },
  "Diminished":       { intervals: [0, 3, 6],         degrees: ["1", "b3", "b5"] },
  "Augmented":        { intervals: [0, 4, 8],         degrees: ["1", "3", "#5"] },
  "6":                { intervals: [0, 4, 7, 9],      degrees: ["1", "3", "5", "6"] },
  "Minor 6":          { intervals: [0, 3, 7, 9],      degrees: ["1", "b3", "5", "6"] },
  "7 (Dominant)":     { intervals: [0, 4, 7, 10],     degrees: ["1", "3", "5", "b7"] },
  "Major 7":          { intervals: [0, 4, 7, 11],     degrees: ["1", "3", "5", "7"] },
  "Minor 7":          { intervals: [0, 3, 7, 10],     degrees: ["1", "b3", "5", "b7"] },
  "Minor Major 7":    { intervals: [0, 3, 7, 11],     degrees: ["1", "b3", "5", "7"] },
  "Diminished 7":     { intervals: [0, 3, 6, 9],      degrees: ["1", "b3", "b5", "bb7"] },
  "Half-Diminished (m7b5)": { intervals: [0, 3, 6, 10], degrees: ["1", "b3", "b5", "b7"] },
  "7sus4":            { intervals: [0, 5, 7, 10],     degrees: ["1", "4", "5", "b7"] },
  "Add9":             { intervals: [0, 4, 7, 2],      degrees: ["1", "3", "5", "9"] },
  "Minor Add9":       { intervals: [0, 3, 7, 2],      degrees: ["1", "b3", "5", "9"] },
  "9":                { intervals: [0, 4, 7, 10, 2],  degrees: ["1", "3", "5", "b7", "9"] },
  "Major 9":          { intervals: [0, 4, 7, 11, 2],  degrees: ["1", "3", "5", "7", "9"] },
  "Minor 9":          { intervals: [0, 3, 7, 10, 2],  degrees: ["1", "b3", "5", "b7", "9"] },
};

// Arpeggio definitions — same interval concept, curated set commonly practiced as arps
const ARPEGGIOS = {
  "Major Triad":          { intervals: [0, 4, 7],        degrees: ["1", "3", "5"] },
  "Minor Triad":          { intervals: [0, 3, 7],        degrees: ["1", "b3", "5"] },
  "Diminished Triad":     { intervals: [0, 3, 6],        degrees: ["1", "b3", "b5"] },
  "Augmented Triad":      { intervals: [0, 4, 8],        degrees: ["1", "3", "#5"] },
  "Major 6":              { intervals: [0, 4, 7, 9],     degrees: ["1", "3", "5", "6"] },
  "Minor 6":              { intervals: [0, 3, 7, 9],     degrees: ["1", "b3", "5", "6"] },
  "Major 7":              { intervals: [0, 4, 7, 11],    degrees: ["1", "3", "5", "7"] },
  "Dominant 7":           { intervals: [0, 4, 7, 10],    degrees: ["1", "3", "5", "b7"] },
  "Minor 7":              { intervals: [0, 3, 7, 10],    degrees: ["1", "b3", "5", "b7"] },
  "Minor Major 7":        { intervals: [0, 3, 7, 11],    degrees: ["1", "b3", "5", "7"] },
  "Half-Diminished (m7b5)": { intervals: [0, 3, 6, 10],  degrees: ["1", "b3", "b5", "b7"] },
  "Diminished 7":         { intervals: [0, 3, 6, 9],     degrees: ["1", "b3", "b5", "bb7"] },
  "Major 9":              { intervals: [0, 4, 7, 11, 2], degrees: ["1", "3", "5", "7", "9"] },
  "Dominant 9":           { intervals: [0, 4, 7, 10, 2], degrees: ["1", "3", "5", "b7", "9"] },
  "Minor 9":              { intervals: [0, 3, 7, 10, 2], degrees: ["1", "b3", "5", "b7", "9"] },
};

const SCALES = {
  "Major (Ionian)":     { intervals: [0, 2, 4, 5, 7, 9, 11],  degrees: ["1", "2", "3", "4", "5", "6", "7"] },
  "Natural Minor":      { intervals: [0, 2, 3, 5, 7, 8, 10],  degrees: ["1", "2", "b3", "4", "5", "b6", "b7"] },
  "Harmonic Minor":     { intervals: [0, 2, 3, 5, 7, 8, 11],  degrees: ["1", "2", "b3", "4", "5", "b6", "7"] },
  "Melodic Minor":      { intervals: [0, 2, 3, 5, 7, 9, 11],  degrees: ["1", "2", "b3", "4", "5", "6", "7"] },
  "Pentatonic Major":   { intervals: [0, 2, 4, 7, 9],         degrees: ["1", "2", "3", "5", "6"] },
  "Pentatonic Minor":   { intervals: [0, 3, 5, 7, 10],        degrees: ["1", "b3", "4", "5", "b7"] },
  "Blues":              { intervals: [0, 3, 5, 6, 7, 10],     degrees: ["1", "b3", "4", "b5", "5", "b7"] },
  "Dorian":             { intervals: [0, 2, 3, 5, 7, 9, 10],  degrees: ["1", "2", "b3", "4", "5", "6", "b7"] },
  "Phrygian":           { intervals: [0, 1, 3, 5, 7, 8, 10],  degrees: ["1", "b2", "b3", "4", "5", "b6", "b7"] },
  "Lydian":             { intervals: [0, 2, 4, 6, 7, 9, 11],  degrees: ["1", "2", "3", "#4", "5", "6", "7"] },
  "Mixolydian":         { intervals: [0, 2, 4, 5, 7, 9, 10],  degrees: ["1", "2", "3", "4", "5", "6", "b7"] },
  "Locrian":            { intervals: [0, 1, 3, 5, 6, 8, 10],  degrees: ["1", "b2", "b3", "4", "b5", "b6", "b7"] },
};

const TUNINGS = {
  "Standard (E A D G B E)": ["E", "A", "D", "G", "B", "E"],
  "Drop D (D A D G B E)":   ["D", "A", "D", "G", "B", "E"],
  "Half-step down":         ["D#", "G#", "C#", "F#", "A#", "D#"],
  "DADGAD":                 ["D", "A", "D", "G", "A", "D"],
  "Open G (D G D G B D)":   ["D", "G", "D", "G", "B", "D"],
  "Open D (D A D F# A D)":  ["D", "A", "D", "F#", "A", "D"],
  "All Fourths (E A D G C F)": ["E", "A", "D", "G", "C", "F"],
};

const DEFAULT_FRETS = 15;

// --- State ---
const state = {
  mode: "scale",   // "scale" | "chord" | "arpeggio"
  root: "A",
  scale: "Natural Minor",
  chord: "Major",
  arpeggio: "Major Triad",
  tuning: "All Fourths (E A D G C F)",
  showIntervals: false,
  viewStyle: "dots", // "dots" | "checker"
  colorMode: "root", // "root" | "palette"
  fretCount: DEFAULT_FRETS,
};

// --- Persistence ---
const STORAGE_KEY = "guitar-app-settings:v1";

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    // Merge only keys we recognise; drop anything that no longer exists
    // (e.g. an old scale/chord name that was renamed or removed).
    if (saved.state) {
      for (const k of Object.keys(state)) {
        if (saved.state[k] !== undefined) state[k] = saved.state[k];
      }
      // Validate dropdowns against current data — fall back to defaults
      if (!SCALES[state.scale]) state.scale = "Natural Minor";
      if (!CHORDS[state.chord]) state.chord = "Major";
      if (!ARPEGGIOS[state.arpeggio]) state.arpeggio = "Major Triad";
      if (!TUNINGS[state.tuning]) state.tuning = "All Fourths (E A D G C F)";
    }
    if (saved.metronome) {
      for (const k of Object.keys(metronome)) {
        // Skip runtime-only fields
        if (["audioCtx", "running", "timerId", "nextNoteTime", "scheduledNotes",
             "currentBeat", "currentSubTick"].includes(k)) continue;
        if (saved.metronome[k] !== undefined) metronome[k] = saved.metronome[k];
      }
    }
  } catch (e) {
    console.warn("Failed to load settings", e);
  }
}

function saveSettings() {
  try {
    const payload = {
      state,
      metronome: {
        bpm: metronome.bpm,
        beats: metronome.beats,
        subdivision: metronome.subdivision,
        volume: metronome.volume,
      },
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {
    console.warn("Failed to save settings", e);
  }
}

// 12-step palette indexed by semitone distance from root.
// Hues spread around the wheel; root stays the red used elsewhere.
const PALETTE = [
  "#ff6b6b", // 0  root (red)
  "#ff8c4a", // 1  b2
  "#ffa94d", // 2  2
  "#ffd93d", // 3  b3
  "#d4e94a", // 4  3
  "#6bcb77", // 5  4
  "#4ecdc4", // 6  b5/#4
  "#4ea1ff", // 7  5
  "#7a7aff", // 8  b6
  "#b07bff", // 9  6
  "#e46bff", // 10 b7
  "#ff6bcb", // 11 7
];

function noteColor(noteName) {
  if (state.colorMode !== "palette") return null;
  const rootIdx = noteIndex(state.root);
  const targetIdx = noteIndex(noteName);
  const semis = (targetIdx - rootIdx + 12) % 12;
  return PALETTE[semis];
}

// --- Helpers ---
function noteIndex(note) {
  const i = NOTES.indexOf(note);
  if (i >= 0) return i;
  // Accept flats
  const flatMap = { "Db": "C#", "Eb": "D#", "Gb": "F#", "Ab": "G#", "Bb": "A#" };
  return NOTES.indexOf(flatMap[note] ?? note);
}

function currentDefinition() {
  if (state.mode === "scale") return SCALES[state.scale];
  if (state.mode === "chord") return CHORDS[state.chord];
  return ARPEGGIOS[state.arpeggio];
}

function currentName() {
  if (state.mode === "scale") return state.scale;
  if (state.mode === "chord") return state.chord;
  return `${state.arpeggio} Arpeggio`;
}

function currentNotes() {
  const rootIdx = noteIndex(state.root);
  const def = currentDefinition();
  return def.intervals.map(iv => NOTES[(rootIdx + iv) % 12]);
}

function degreeFor(noteName) {
  const def = currentDefinition();
  const rootIdx = noteIndex(state.root);
  const targetIdx = noteIndex(noteName);
  const semis = (targetIdx - rootIdx + 12) % 12;
  // Find the degree whose interval matches (mod 12)
  for (let i = 0; i < def.intervals.length; i++) {
    if (def.intervals[i] % 12 === semis) return def.degrees[i];
  }
  return null;
}

function applyStateToControls() {
  // Reflect loaded state on the mode toggle + visibility of matching field.
  document.querySelectorAll(".mode-btn").forEach(b =>
    b.classList.toggle("active", b.dataset.mode === state.mode));
  document.getElementById("scaleField").classList.toggle("hidden", state.mode !== "scale");
  document.getElementById("chordField").classList.toggle("hidden", state.mode !== "chord");
  document.getElementById("arpField").classList.toggle("hidden", state.mode !== "arpeggio");
  document.getElementById("showIntervals").checked = state.showIntervals;
  const styleSel = document.getElementById("viewStyle");
  if (styleSel) styleSel.value = state.viewStyle;
  const colorSel = document.getElementById("colorMode");
  if (colorSel) colorSel.value = state.colorMode;
  const fretSel = document.getElementById("fretCount");
  if (fretSel) fretSel.value = String(state.fretCount);
}

// --- Populate selects ---
function populateSelects() {
  const rootSel = document.getElementById("root");
  NOTES.forEach(n => {
    const label = FLAT_EQUIV[n] ? `${n} / ${FLAT_EQUIV[n]}` : n;
    rootSel.add(new Option(label, n));
  });
  rootSel.value = state.root;

  const scaleSel = document.getElementById("scale");
  Object.keys(SCALES).forEach(s => scaleSel.add(new Option(s, s)));
  scaleSel.value = state.scale;

  const chordSel = document.getElementById("chord");
  Object.keys(CHORDS).forEach(c => chordSel.add(new Option(c, c)));
  chordSel.value = state.chord;

  const arpSel = document.getElementById("arpeggio");
  Object.keys(ARPEGGIOS).forEach(a => arpSel.add(new Option(a, a)));
  arpSel.value = state.arpeggio;

  const tuningSel = document.getElementById("tuning");
  Object.keys(TUNINGS).forEach(t => tuningSel.add(new Option(t, t)));
  tuningSel.value = state.tuning;
}

// --- Render scale/chord info ---
function renderInfo() {
  const notes = currentNotes();
  document.getElementById("scaleTitle").textContent = `${state.root} ${currentName()}`;

  const container = document.getElementById("scaleNotes");
  container.innerHTML = "";
  const def = currentDefinition();
  notes.forEach((n, i) => {
    const chip = document.createElement("span");
    chip.className = "note-chip" + (i === 0 ? " root" : "");
    chip.textContent = state.showIntervals ? def.degrees[i] : n;
    const col = noteColor(n);
    if (col && i !== 0) {
      chip.style.background = col;
      chip.style.borderColor = col;
      chip.style.color = "#1b1d21";
    }
    container.appendChild(chip);
  });
}

// --- Render fretboard SVG ---
function renderFretboard() {
  const tuning = TUNINGS[state.tuning]; // index 0 = low E (6th string)
  const notes = new Set(currentNotes());
  const rootName = NOTES[noteIndex(state.root)];

  const marginLeft = 50;
  const marginRight = 20;
  const marginTop = 30;
  const marginBottom = 30;
  const fretWidth = 58;
  const stringSpacing = 30;
  const numStrings = tuning.length;

  const width = marginLeft + marginRight + fretWidth * state.fretCount;
  const height = marginTop + marginBottom + stringSpacing * (numStrings - 1);

  // Build SVG
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("width", width);
  svg.setAttribute("height", height);

  // Board background
  const bg = document.createElementNS(svgNS, "rect");
  bg.setAttribute("x", marginLeft);
  bg.setAttribute("y", marginTop - 2);
  bg.setAttribute("width", fretWidth * state.fretCount);
  bg.setAttribute("height", stringSpacing * (numStrings - 1) + 4);
  bg.setAttribute("style", "fill: var(--board)");
  bg.setAttribute("rx", "3");
  svg.appendChild(bg);

  // Inlays — defined here, drawn below (after any empty cells in checker mode,
  // so they remain visible).
  const singleInlayFrets = [3, 5, 7, 9, 15];
  const doubleInlayFrets = [12];
  const midY = marginTop + (stringSpacing * (numStrings - 1)) / 2;

  const drawInlays = () => {
    singleInlayFrets.forEach(fret => {
      if (fret > state.fretCount) return;
      const cx = marginLeft + (fret - 0.5) * fretWidth;
      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", cx);
      dot.setAttribute("cy", midY);
      dot.setAttribute("r", 5);
      dot.setAttribute("style", "fill: var(--inlay)");
      svg.appendChild(dot);
    });

    doubleInlayFrets.forEach(fret => {
      if (fret > state.fretCount) return;
      const cx = marginLeft + (fret - 0.5) * fretWidth;
      const y1 = marginTop + stringSpacing * 1;
      const y2 = marginTop + stringSpacing * (numStrings - 2);
      [y1, y2].forEach(cy => {
        const dot = document.createElementNS(svgNS, "circle");
        dot.setAttribute("cx", cx);
        dot.setAttribute("cy", cy);
        dot.setAttribute("r", 5);
        dot.setAttribute("style", "fill: var(--inlay)");
        svg.appendChild(dot);
      });
    });
  };

  // In dots mode inlays sit directly on the board. In checker mode they're
  // drawn after the empty cells (below) so they aren't covered.
  if (state.viewStyle !== "checker") drawInlays();

  // Fret lines (nut = fret 0, thicker)
  for (let f = 0; f <= state.fretCount; f++) {
    const x = marginLeft + f * fretWidth;
    const line = document.createElementNS(svgNS, "line");
    line.setAttribute("x1", x);
    line.setAttribute("x2", x);
    line.setAttribute("y1", marginTop);
    line.setAttribute("y2", marginTop + stringSpacing * (numStrings - 1));
    line.setAttribute("style", f === 0 ? "stroke: #eee" : "stroke: var(--fret-line)");
    line.setAttribute("stroke-width", f === 0 ? 4 : 2);
    svg.appendChild(line);
  }

  // Fret numbers — placed well below the last string cell so they clear the
  // checker cells.
  const fretNumberY = marginTop + stringSpacing * (numStrings - 1) + (stringSpacing / 2) + 10;
  for (let f = 1; f <= state.fretCount; f++) {
    const x = marginLeft + (f - 0.5) * fretWidth;
    const label = document.createElementNS(svgNS, "text");
    label.setAttribute("x", x);
    label.setAttribute("y", fretNumberY);
    label.setAttribute("class", "fret-label");
    label.textContent = f;
    svg.appendChild(label);
  }

  // Strings (render from high string at top to low string at bottom)
  // tuning array: 0 = low (6th string). Visually we want 1st string (high) on top.
  for (let s = 0; s < numStrings; s++) {
    const y = marginTop + s * stringSpacing;
    const line = document.createElementNS(svgNS, "line");
    line.setAttribute("x1", marginLeft);
    line.setAttribute("x2", marginLeft + fretWidth * state.fretCount);
    line.setAttribute("y1", y);
    line.setAttribute("y2", y);
    line.setAttribute("style", "stroke: var(--string-line)");
    line.setAttribute("stroke-width", 1 + (numStrings - 1 - s) * 0.25);
    svg.appendChild(line);

    // String label (open-note name) — tuning[numStrings - 1 - s] because top = highest string
    const openNote = tuning[numStrings - 1 - s];
    const label = document.createElementNS(svgNS, "text");
    label.setAttribute("x", marginLeft - 10);
    label.setAttribute("y", y);
    label.setAttribute("class", "string-label");
    label.textContent = openNote;
    svg.appendChild(label);
  }

  // Notes on strings
  const cellHeight = stringSpacing - 2;

  // In checker mode, lay down an empty rectangle for every fret-cell first
  // so that unhighlighted positions still read as a grid. Inlays are then
  // drawn on top so they remain visible.
  if (state.viewStyle === "checker") {
    for (let s = 0; s < numStrings; s++) {
      const y = marginTop + s * stringSpacing;
      for (let f = 1; f <= state.fretCount; f++) {
        const rect = document.createElementNS(svgNS, "rect");
        rect.setAttribute("x", marginLeft + (f - 1) * fretWidth + 2);
        rect.setAttribute("y", y - cellHeight / 2);
        rect.setAttribute("width", fretWidth - 4);
        rect.setAttribute("height", cellHeight);
        rect.setAttribute("rx", 2);
        rect.setAttribute("class", "empty-cell");
        svg.appendChild(rect);
      }
    }
    drawInlays();
  }

  for (let s = 0; s < numStrings; s++) {
    const openNote = tuning[numStrings - 1 - s];
    const openIdx = noteIndex(openNote);
    const y = marginTop + s * stringSpacing;

    for (let f = 0; f <= state.fretCount; f++) {
      const noteAtFret = NOTES[(openIdx + f) % 12];
      if (!notes.has(noteAtFret)) continue;

      // Nut notes drawn just before fret 1; fretted notes centered between frets
      const x = f === 0
        ? marginLeft - 22
        : marginLeft + (f - 0.5) * fretWidth;

      const isRoot = noteAtFret === rootName;

      const paletteColor = noteColor(noteAtFret);

      if (state.viewStyle === "checker" && f > 0) {
        const rect = document.createElementNS(svgNS, "rect");
        rect.setAttribute("x", marginLeft + (f - 1) * fretWidth + 2);
        rect.setAttribute("y", y - cellHeight / 2);
        rect.setAttribute("width", fretWidth - 4);
        rect.setAttribute("height", cellHeight);
        rect.setAttribute("rx", 2);
        rect.setAttribute("class", "note-cell" + (isRoot ? " root" : ""));
        if (paletteColor) rect.setAttribute("style", `fill: ${paletteColor}`);
        svg.appendChild(rect);
      } else {
        const dot = document.createElementNS(svgNS, "circle");
        dot.setAttribute("cx", x);
        dot.setAttribute("cy", y);
        dot.setAttribute("r", 11);
        dot.setAttribute("class", "note-dot" + (isRoot ? " root" : ""));
        if (paletteColor) dot.setAttribute("style", `fill: ${paletteColor}`);
        svg.appendChild(dot);
      }

      const text = document.createElementNS(svgNS, "text");
      text.setAttribute("x", x);
      text.setAttribute("y", y);
      text.setAttribute("class", "note-text");
      text.textContent = state.showIntervals
        ? degreeFor(noteAtFret)
        : noteAtFret;
      svg.appendChild(text);
    }
  }

  const container = document.getElementById("fretboard");
  container.innerHTML = "";
  container.appendChild(svg);
}

// --- Wire up ---
function render() {
  renderInfo();
  renderFretboard();
  saveSettings();
}

function init() {
  loadSettings();
  applyStateToControls();
  populateSelects();

  document.getElementById("root").addEventListener("change", e => {
    state.root = e.target.value; render();
  });
  document.getElementById("scale").addEventListener("change", e => {
    state.scale = e.target.value; render();
  });
  document.getElementById("chord").addEventListener("change", e => {
    state.chord = e.target.value; render();
  });
  document.getElementById("arpeggio").addEventListener("change", e => {
    state.arpeggio = e.target.value; render();
  });

  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach(b =>
        b.classList.toggle("active", b.dataset.mode === state.mode));
      document.getElementById("scaleField").classList.toggle("hidden", state.mode !== "scale");
      document.getElementById("chordField").classList.toggle("hidden", state.mode !== "chord");
      document.getElementById("arpField").classList.toggle("hidden", state.mode !== "arpeggio");
      render();
    });
  });

  document.getElementById("tuning").addEventListener("change", e => {
    state.tuning = e.target.value; render();
  });
  document.getElementById("showIntervals").addEventListener("change", e => {
    state.showIntervals = e.target.checked; render();
  });
  document.getElementById("viewStyle").addEventListener("change", e => {
    state.viewStyle = e.target.value; render();
  });
  document.getElementById("colorMode").addEventListener("change", e => {
    state.colorMode = e.target.value; render();
  });
  document.getElementById("fretCount").addEventListener("change", e => {
    state.fretCount = Number(e.target.value); render();
  });

  render();
}

// --- Metronome ---
// Uses Web Audio API scheduler pattern: schedule clicks ~100ms ahead
// with a 25ms lookahead interval. Avoids setInterval drift.
const metronome = {
  audioCtx: null,
  running: false,
  bpm: 100,
  beats: 4,
  subdivision: 1,
  volume: 0.35,
  currentBeat: 0,      // 0-indexed beat within measure
  currentSubTick: 0,   // counts subdivisions globally; beat = floor(tick / subdivision)
  nextNoteTime: 0,
  lookaheadMs: 25,
  scheduleAheadSec: 0.1,
  timerId: null,
  scheduledNotes: [],  // { tick, time } for visual sync
};

function metClick(time, isAccent, isBeat) {
  const ctx = metronome.audioCtx;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  // Accent = higher pitch + louder; off-beat subdivisions = quieter, lower
  let freq, peak;
  if (isAccent) { freq = 1500; peak = 0.7; }
  else if (isBeat) { freq = 900; peak = 0.5; }
  else { freq = 700; peak = 0.25; }

  osc.frequency.value = freq;
  osc.type = "square";
  const scaledPeak = Math.max(0.0001, peak * metronome.volume);
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(scaledPeak, time + 0.001);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);

  osc.connect(gain).connect(ctx.destination);
  osc.start(time);
  osc.stop(time + 0.06);
}

function metScheduler() {
  const ctx = metronome.audioCtx;
  const secondsPerSub = 60.0 / metronome.bpm / metronome.subdivision;

  while (metronome.nextNoteTime < ctx.currentTime + metronome.scheduleAheadSec) {
    const tick = metronome.currentSubTick;
    const isBeat = tick % metronome.subdivision === 0;
    const beatIndex = Math.floor(tick / metronome.subdivision) % metronome.beats;
    const isAccent = isBeat && beatIndex === 0;

    metClick(metronome.nextNoteTime, isAccent, isBeat);
    metronome.scheduledNotes.push({ beatIndex, isBeat, time: metronome.nextNoteTime });

    metronome.nextNoteTime += secondsPerSub;
    metronome.currentSubTick++;
  }
}

function metVisualTick() {
  if (!metronome.running) return;
  const ctx = metronome.audioCtx;
  const now = ctx.currentTime;
  let lastFired = null;
  while (metronome.scheduledNotes.length && metronome.scheduledNotes[0].time <= now) {
    lastFired = metronome.scheduledNotes.shift();
  }
  if (lastFired && lastFired.isBeat) {
    highlightBeat(lastFired.beatIndex);
  }
  requestAnimationFrame(metVisualTick);
}

function highlightBeat(beatIndex) {
  const dots = document.querySelectorAll(".beat-dot");
  dots.forEach((d, i) => {
    d.classList.toggle("active", i === beatIndex);
  });
}

function renderBeatIndicator() {
  const container = document.getElementById("beatIndicator");
  container.innerHTML = "";
  for (let i = 0; i < metronome.beats; i++) {
    const dot = document.createElement("div");
    dot.className = "beat-dot" + (i === 0 ? " accent" : "");
    container.appendChild(dot);
  }
}

function metStart() {
  if (!metronome.audioCtx) {
    metronome.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (metronome.audioCtx.state === "suspended") {
    metronome.audioCtx.resume();
  }
  metronome.running = true;
  metronome.currentSubTick = 0;
  metronome.scheduledNotes = [];
  metronome.nextNoteTime = metronome.audioCtx.currentTime + 0.05;
  metronome.timerId = setInterval(metScheduler, metronome.lookaheadMs);
  requestAnimationFrame(metVisualTick);

  const btn = document.getElementById("metToggle");
  btn.textContent = "Stop";
  btn.classList.add("running");
}

function metStop() {
  metronome.running = false;
  clearInterval(metronome.timerId);
  metronome.timerId = null;
  metronome.scheduledNotes = [];

  const btn = document.getElementById("metToggle");
  btn.textContent = "Start";
  btn.classList.remove("running");
  document.querySelectorAll(".beat-dot").forEach(d => d.classList.remove("active"));
}

function metInit() {
  const toggle = document.getElementById("metToggle");
  const bpmSlider = document.getElementById("bpmSlider");
  const bpmInput = document.getElementById("bpmInput");
  const beatsSel = document.getElementById("beats");
  const subSel = document.getElementById("subdivision");

  const setBpm = v => {
    const n = Math.max(30, Math.min(240, Number(v) || metronome.bpm));
    metronome.bpm = n;
    bpmSlider.value = n;
    bpmInput.value = n;
  };

  toggle.addEventListener("click", () => {
    metronome.running ? metStop() : metStart();
  });
  bpmSlider.addEventListener("input", e => setBpm(e.target.value));
  bpmInput.addEventListener("change", e => setBpm(e.target.value));
  beatsSel.addEventListener("change", e => {
    metronome.beats = Number(e.target.value);
    renderBeatIndicator();
  });
  subSel.addEventListener("change", e => {
    metronome.subdivision = Number(e.target.value);
  });

  const volSlider = document.getElementById("volumeSlider");
  const volValue = document.getElementById("volumeValue");
  volSlider.addEventListener("input", e => {
    const pct = Number(e.target.value);
    metronome.volume = pct / 100;
    volValue.textContent = `${pct}%`;
  });

  // Space bar = start/stop (ignore when typing in inputs)
  document.addEventListener("keydown", e => {
    if (e.code !== "Space") return;
    const t = e.target;
    if (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA") return;
    e.preventDefault();
    metronome.running ? metStop() : metStart();
  });

  renderBeatIndicator();
}

function applyMetronomeToControls() {
  const bpmSlider = document.getElementById("bpmSlider");
  const bpmInput = document.getElementById("bpmInput");
  const beatsSel = document.getElementById("beats");
  const subSel = document.getElementById("subdivision");
  const volSlider = document.getElementById("volumeSlider");
  const volValue = document.getElementById("volumeValue");
  if (bpmSlider) bpmSlider.value = metronome.bpm;
  if (bpmInput) bpmInput.value = metronome.bpm;
  if (beatsSel) beatsSel.value = metronome.beats;
  if (subSel) subSel.value = metronome.subdivision;
  if (volSlider) volSlider.value = Math.round(metronome.volume * 100);
  if (volValue) volValue.textContent = `${Math.round(metronome.volume * 100)}%`;
  renderBeatIndicator();
}

// Bootstrap: metronome const must exist before init() runs loadSettings,
// which reads metronome state.
metInit();
init();
applyMetronomeToControls();
