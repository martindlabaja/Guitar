// --- Music theory data ---
const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT_EQUIV = { "C#": "Db", "D#": "Eb", "F#": "Gb", "G#": "Ab", "A#": "Bb" };

// Chord definitions — intervals from root in semitones.
// Extensions are stored folded into one octave (9 = 2, 11 = 5, 13 = 9); the
// `degrees` labels carry the real name. `group` drives the <optgroup> split.
const CHORDS = {
  // --- Triads ---
  "Major":            { group: "Triads", intervals: [0, 4, 7],  degrees: ["1", "3", "5"] },
  "Minor":            { group: "Triads", intervals: [0, 3, 7],  degrees: ["1", "b3", "5"] },
  "Sus2":             { group: "Triads", intervals: [0, 2, 7],  degrees: ["1", "2", "5"] },
  "Sus4":             { group: "Triads", intervals: [0, 5, 7],  degrees: ["1", "4", "5"] },
  "Diminished":       { group: "Triads", intervals: [0, 3, 6],  degrees: ["1", "b3", "b5"] },
  "Augmented":        { group: "Triads", intervals: [0, 4, 8],  degrees: ["1", "3", "#5"] },

  // --- Sixths & sevenths ---
  "6 (Major)":        { group: "Sixths & Sevenths", intervals: [0, 4, 7, 9],  degrees: ["1", "3", "5", "6"] },
  "Minor 6":          { group: "Sixths & Sevenths", intervals: [0, 3, 7, 9],  degrees: ["1", "b3", "5", "6"] },
  "7 (Dominant)":     { group: "Sixths & Sevenths", intervals: [0, 4, 7, 10], degrees: ["1", "3", "5", "b7"] },
  "Major 7":          { group: "Sixths & Sevenths", intervals: [0, 4, 7, 11], degrees: ["1", "3", "5", "7"] },
  "Minor 7":          { group: "Sixths & Sevenths", intervals: [0, 3, 7, 10], degrees: ["1", "b3", "5", "b7"] },
  "Minor Major 7":    { group: "Sixths & Sevenths", intervals: [0, 3, 7, 11], degrees: ["1", "b3", "5", "7"] },
  "Diminished 7":     { group: "Sixths & Sevenths", intervals: [0, 3, 6, 9],  degrees: ["1", "b3", "b5", "bb7"] },
  "Half-Diminished (m7b5)": { group: "Sixths & Sevenths", intervals: [0, 3, 6, 10], degrees: ["1", "b3", "b5", "b7"] },
  "Diminished Major 7": { group: "Sixths & Sevenths", intervals: [0, 3, 6, 11], degrees: ["1", "b3", "b5", "7"] },
  "7b5":              { group: "Sixths & Sevenths", intervals: [0, 4, 6, 10], degrees: ["1", "3", "b5", "b7"] },
  "Augmented 7 (7#5)": { group: "Sixths & Sevenths", intervals: [0, 4, 8, 10], degrees: ["1", "3", "#5", "b7"] },
  "Augmented Major 7 (maj7#5)": { group: "Sixths & Sevenths", intervals: [0, 4, 8, 11], degrees: ["1", "3", "#5", "7"] },
  "7sus4":            { group: "Sixths & Sevenths", intervals: [0, 5, 7, 10], degrees: ["1", "4", "5", "b7"] },

  // --- Ninths, elevenths & added tones ---
  "Add9":             { group: "Ninths & Elevenths", intervals: [0, 4, 7, 2],  degrees: ["1", "3", "5", "9"] },
  "Minor Add9":       { group: "Ninths & Elevenths", intervals: [0, 3, 7, 2],  degrees: ["1", "b3", "5", "9"] },
  "6/9":              { group: "Ninths & Elevenths", intervals: [0, 4, 7, 9, 2], degrees: ["1", "3", "5", "6", "9"] },
  "Minor 6/9":        { group: "Ninths & Elevenths", intervals: [0, 3, 7, 9, 2], degrees: ["1", "b3", "5", "6", "9"] },
  "9 (Dominant)":     { group: "Ninths & Elevenths", intervals: [0, 4, 7, 10, 2], degrees: ["1", "3", "5", "b7", "9"] },
  "Major 9":          { group: "Ninths & Elevenths", intervals: [0, 4, 7, 11, 2], degrees: ["1", "3", "5", "7", "9"] },
  "Minor 9":          { group: "Ninths & Elevenths", intervals: [0, 3, 7, 10, 2], degrees: ["1", "b3", "5", "b7", "9"] },
  "Minor Major 9":    { group: "Ninths & Elevenths", intervals: [0, 3, 7, 11, 2], degrees: ["1", "b3", "5", "7", "9"] },
  "9sus4":            { group: "Ninths & Elevenths", intervals: [0, 5, 7, 10, 2], degrees: ["1", "4", "5", "b7", "9"] },
  "Major 7#11":       { group: "Ninths & Elevenths", intervals: [0, 4, 7, 11, 6], degrees: ["1", "3", "5", "7", "#11"] },
  "Major 9#11":       { group: "Ninths & Elevenths", intervals: [0, 4, 7, 11, 2, 6], degrees: ["1", "3", "5", "7", "9", "#11"] },
  "9#11":             { group: "Ninths & Elevenths", intervals: [0, 4, 7, 10, 2, 6], degrees: ["1", "3", "5", "b7", "9", "#11"] },
  "11 (no 3rd)":      { group: "Ninths & Elevenths", intervals: [0, 7, 10, 2, 5], degrees: ["1", "5", "b7", "9", "11"] },
  "Minor 11":         { group: "Ninths & Elevenths", intervals: [0, 3, 7, 10, 2, 5], degrees: ["1", "b3", "5", "b7", "9", "11"] },

  // --- Thirteenths ---
  "13 (Dominant)":    { group: "Thirteenths", intervals: [0, 4, 7, 10, 2, 9], degrees: ["1", "3", "5", "b7", "9", "13"] },
  "Major 13":         { group: "Thirteenths", intervals: [0, 4, 7, 11, 2, 9], degrees: ["1", "3", "5", "7", "9", "13"] },
  "Minor 13":         { group: "Thirteenths", intervals: [0, 3, 7, 10, 2, 9], degrees: ["1", "b3", "5", "b7", "9", "13"] },
  "13sus4":           { group: "Thirteenths", intervals: [0, 5, 7, 10, 2, 9], degrees: ["1", "4", "5", "b7", "9", "13"] },
  "13#11":            { group: "Thirteenths", intervals: [0, 4, 7, 10, 2, 6, 9], degrees: ["1", "3", "5", "b7", "9", "#11", "13"] },

  // --- Altered dominants ---
  "7b9":              { group: "Altered Dominants", intervals: [0, 4, 7, 10, 1], degrees: ["1", "3", "5", "b7", "b9"] },
  "7#9":              { group: "Altered Dominants", intervals: [0, 4, 7, 10, 3], degrees: ["1", "3", "5", "b7", "#9"] },
  "7#11":             { group: "Altered Dominants", intervals: [0, 4, 7, 10, 6], degrees: ["1", "3", "5", "b7", "#11"] },
  "7b13":             { group: "Altered Dominants", intervals: [0, 4, 7, 10, 8], degrees: ["1", "3", "5", "b7", "b13"] },
  "7b9b13":           { group: "Altered Dominants", intervals: [0, 4, 7, 10, 1, 8], degrees: ["1", "3", "5", "b7", "b9", "b13"] },
  "13b9":             { group: "Altered Dominants", intervals: [0, 4, 7, 10, 1, 9], degrees: ["1", "3", "5", "b7", "b9", "13"] },
  "7alt (7#9b13)":    { group: "Altered Dominants", intervals: [0, 4, 10, 3, 8], degrees: ["1", "3", "b7", "#9", "b13"] },
};

// Arpeggio definitions — same interval concept, curated set commonly practiced as arps
const ARPEGGIOS = {
  "Major Triad":          { group: "Triads", intervals: [0, 4, 7], degrees: ["1", "3", "5"] },
  "Minor Triad":          { group: "Triads", intervals: [0, 3, 7], degrees: ["1", "b3", "5"] },
  "Diminished Triad":     { group: "Triads", intervals: [0, 3, 6], degrees: ["1", "b3", "b5"] },
  "Augmented Triad":      { group: "Triads", intervals: [0, 4, 8], degrees: ["1", "3", "#5"] },

  "Major 6":              { group: "Sixths & Sevenths", intervals: [0, 4, 7, 9],  degrees: ["1", "3", "5", "6"] },
  "Minor 6":              { group: "Sixths & Sevenths", intervals: [0, 3, 7, 9],  degrees: ["1", "b3", "5", "6"] },
  "Major 7":              { group: "Sixths & Sevenths", intervals: [0, 4, 7, 11], degrees: ["1", "3", "5", "7"] },
  "Dominant 7":           { group: "Sixths & Sevenths", intervals: [0, 4, 7, 10], degrees: ["1", "3", "5", "b7"] },
  "Minor 7":              { group: "Sixths & Sevenths", intervals: [0, 3, 7, 10], degrees: ["1", "b3", "5", "b7"] },
  "Minor Major 7":        { group: "Sixths & Sevenths", intervals: [0, 3, 7, 11], degrees: ["1", "b3", "5", "7"] },
  "Half-Diminished (m7b5)": { group: "Sixths & Sevenths", intervals: [0, 3, 6, 10], degrees: ["1", "b3", "b5", "b7"] },
  "Diminished 7":         { group: "Sixths & Sevenths", intervals: [0, 3, 6, 9],  degrees: ["1", "b3", "b5", "bb7"] },
  "Augmented 7 (7#5)":    { group: "Sixths & Sevenths", intervals: [0, 4, 8, 10], degrees: ["1", "3", "#5", "b7"] },
  "Augmented Major 7":    { group: "Sixths & Sevenths", intervals: [0, 4, 8, 11], degrees: ["1", "3", "#5", "7"] },

  "Major 9":              { group: "Extensions", intervals: [0, 4, 7, 11, 2], degrees: ["1", "3", "5", "7", "9"] },
  "Dominant 9":           { group: "Extensions", intervals: [0, 4, 7, 10, 2], degrees: ["1", "3", "5", "b7", "9"] },
  "Minor 9":              { group: "Extensions", intervals: [0, 3, 7, 10, 2], degrees: ["1", "b3", "5", "b7", "9"] },
  "6/9":                  { group: "Extensions", intervals: [0, 4, 7, 9, 2],  degrees: ["1", "3", "5", "6", "9"] },
  "Minor 11":             { group: "Extensions", intervals: [0, 3, 7, 10, 2, 5], degrees: ["1", "b3", "5", "b7", "9", "11"] },
  "Major 7#11":           { group: "Extensions", intervals: [0, 4, 7, 11, 6], degrees: ["1", "3", "5", "7", "#11"] },
  "Dominant 13":          { group: "Extensions", intervals: [0, 4, 7, 10, 2, 9], degrees: ["1", "3", "5", "b7", "9", "13"] },

  "Dominant 7b9":         { group: "Altered Dominants", intervals: [0, 4, 7, 10, 1], degrees: ["1", "3", "5", "b7", "b9"] },
  "Dominant 7#9":         { group: "Altered Dominants", intervals: [0, 4, 7, 10, 3], degrees: ["1", "3", "5", "b7", "#9"] },
  "Dominant 7#11":        { group: "Altered Dominants", intervals: [0, 4, 7, 10, 6], degrees: ["1", "3", "5", "b7", "#11"] },
  "Dominant 7alt":        { group: "Altered Dominants", intervals: [0, 4, 10, 3, 8], degrees: ["1", "3", "b7", "#9", "b13"] },
};

// Scale definitions — intervals from root in semitones, one octave, ascending.
// `group` drives the <optgroup> split in the dropdown. The modal families are
// listed in mode order (I, II, III...) so the arrow keys walk the parent scale.
const SCALES = {
  // --- Modes of the major scale ---
  "Ionian (Major)":           { group: "Major Modes", intervals: [0, 2, 4, 5, 7, 9, 11],  degrees: ["1", "2", "3", "4", "5", "6", "7"] },
  "Dorian":                   { group: "Major Modes", intervals: [0, 2, 3, 5, 7, 9, 10],  degrees: ["1", "2", "b3", "4", "5", "6", "b7"] },
  "Phrygian":                 { group: "Major Modes", intervals: [0, 1, 3, 5, 7, 8, 10],  degrees: ["1", "b2", "b3", "4", "5", "b6", "b7"] },
  "Lydian":                   { group: "Major Modes", intervals: [0, 2, 4, 6, 7, 9, 11],  degrees: ["1", "2", "3", "#4", "5", "6", "7"] },
  "Mixolydian":               { group: "Major Modes", intervals: [0, 2, 4, 5, 7, 9, 10],  degrees: ["1", "2", "3", "4", "5", "6", "b7"] },
  "Aeolian (Natural Minor)":  { group: "Major Modes", intervals: [0, 2, 3, 5, 7, 8, 10],  degrees: ["1", "2", "b3", "4", "5", "b6", "b7"] },
  "Locrian":                  { group: "Major Modes", intervals: [0, 1, 3, 5, 6, 8, 10],  degrees: ["1", "b2", "b3", "4", "b5", "b6", "b7"] },

  // --- Modes of the melodic minor scale (jazz minor) ---
  "Melodic Minor":            { group: "Melodic Minor Modes", intervals: [0, 2, 3, 5, 7, 9, 11],  degrees: ["1", "2", "b3", "4", "5", "6", "7"] },
  "Dorian b2":                { group: "Melodic Minor Modes", intervals: [0, 1, 3, 5, 7, 9, 10],  degrees: ["1", "b2", "b3", "4", "5", "6", "b7"] },
  "Lydian Augmented":         { group: "Melodic Minor Modes", intervals: [0, 2, 4, 6, 8, 9, 11],  degrees: ["1", "2", "3", "#4", "#5", "6", "7"] },
  "Lydian Dominant":          { group: "Melodic Minor Modes", intervals: [0, 2, 4, 6, 7, 9, 10],  degrees: ["1", "2", "3", "#4", "5", "6", "b7"] },
  "Mixolydian b6":            { group: "Melodic Minor Modes", intervals: [0, 2, 4, 5, 7, 8, 10],  degrees: ["1", "2", "3", "4", "5", "b6", "b7"] },
  "Locrian #2 (Half-Dim)":    { group: "Melodic Minor Modes", intervals: [0, 2, 3, 5, 6, 8, 10],  degrees: ["1", "2", "b3", "4", "b5", "b6", "b7"] },
  "Altered (Super Locrian)":  { group: "Melodic Minor Modes", intervals: [0, 1, 3, 4, 6, 8, 10],  degrees: ["1", "b9", "#9", "3", "b5", "b13", "b7"] },

  // --- Modes of the harmonic minor scale ---
  "Harmonic Minor":           { group: "Harmonic Minor Modes", intervals: [0, 2, 3, 5, 7, 8, 11],  degrees: ["1", "2", "b3", "4", "5", "b6", "7"] },
  "Locrian #6":               { group: "Harmonic Minor Modes", intervals: [0, 1, 3, 5, 6, 9, 10],  degrees: ["1", "b2", "b3", "4", "b5", "6", "b7"] },
  "Ionian #5":                { group: "Harmonic Minor Modes", intervals: [0, 2, 4, 5, 8, 9, 11],  degrees: ["1", "2", "3", "4", "#5", "6", "7"] },
  "Dorian #4 (Ukrainian)":    { group: "Harmonic Minor Modes", intervals: [0, 2, 3, 6, 7, 9, 10],  degrees: ["1", "2", "b3", "#4", "5", "6", "b7"] },
  "Phrygian Dominant":        { group: "Harmonic Minor Modes", intervals: [0, 1, 4, 5, 7, 8, 10],  degrees: ["1", "b2", "3", "4", "5", "b6", "b7"] },
  "Lydian #2":                { group: "Harmonic Minor Modes", intervals: [0, 3, 4, 6, 7, 9, 11],  degrees: ["1", "#2", "3", "#4", "5", "6", "7"] },
  "Super Locrian bb7":        { group: "Harmonic Minor Modes", intervals: [0, 1, 3, 4, 6, 8, 9],   degrees: ["1", "b2", "b3", "b4", "b5", "b6", "bb7"] },

  // --- Pentatonics & blues ---
  "Major Pentatonic":         { group: "Pentatonic & Blues", intervals: [0, 2, 4, 7, 9],       degrees: ["1", "2", "3", "5", "6"] },
  "Minor Pentatonic":         { group: "Pentatonic & Blues", intervals: [0, 3, 5, 7, 10],      degrees: ["1", "b3", "4", "5", "b7"] },
  "Suspended (Egyptian)":     { group: "Pentatonic & Blues", intervals: [0, 2, 5, 7, 10],      degrees: ["1", "2", "4", "5", "b7"] },
  "Blues Minor (Man Gong)":   { group: "Pentatonic & Blues", intervals: [0, 3, 5, 8, 10],      degrees: ["1", "b3", "4", "b6", "b7"] },
  "Dominant Pentatonic":      { group: "Pentatonic & Blues", intervals: [0, 2, 4, 7, 10],      degrees: ["1", "2", "3", "5", "b7"] },
  "Minor Blues":              { group: "Pentatonic & Blues", intervals: [0, 3, 5, 6, 7, 10],   degrees: ["1", "b3", "4", "b5", "5", "b7"] },
  "Major Blues":              { group: "Pentatonic & Blues", intervals: [0, 2, 3, 4, 7, 9],    degrees: ["1", "2", "b3", "3", "5", "6"] },

  // --- Symmetric scales ---
  "Whole Tone":               { group: "Symmetric", intervals: [0, 2, 4, 6, 8, 10],              degrees: ["1", "2", "3", "#4", "#5", "b7"] },
  "Diminished (Whole-Half)":  { group: "Symmetric", intervals: [0, 2, 3, 5, 6, 8, 9, 11],        degrees: ["1", "2", "b3", "4", "b5", "b6", "6", "7"] },
  "Diminished (Half-Whole)":  { group: "Symmetric", intervals: [0, 1, 3, 4, 6, 7, 9, 10],        degrees: ["1", "b9", "#9", "3", "#11", "5", "13", "b7"] },
  "Augmented":                { group: "Symmetric", intervals: [0, 3, 4, 7, 8, 11],              degrees: ["1", "#2", "3", "5", "#5", "7"] },
  "Chromatic":                { group: "Symmetric", intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], degrees: ["1", "b2", "2", "b3", "3", "4", "b5", "5", "b6", "6", "b7", "7"] },

  // --- Exotic & world ---
  "Harmonic Major":           { group: "Exotic & World", intervals: [0, 2, 4, 5, 7, 8, 11],   degrees: ["1", "2", "3", "4", "5", "b6", "7"] },
  "Double Harmonic":          { group: "Exotic & World", intervals: [0, 1, 4, 5, 7, 8, 11],   degrees: ["1", "b2", "3", "4", "5", "b6", "7"] },
  "Hungarian Minor":          { group: "Exotic & World", intervals: [0, 2, 3, 6, 7, 8, 11],   degrees: ["1", "2", "b3", "#4", "5", "b6", "7"] },
  "Hungarian Major":          { group: "Exotic & World", intervals: [0, 3, 4, 6, 7, 9, 10],   degrees: ["1", "#2", "3", "#4", "5", "6", "b7"] },
  "Neapolitan Major":         { group: "Exotic & World", intervals: [0, 1, 3, 5, 7, 9, 11],   degrees: ["1", "b2", "b3", "4", "5", "6", "7"] },
  "Neapolitan Minor":         { group: "Exotic & World", intervals: [0, 1, 3, 5, 7, 8, 11],   degrees: ["1", "b2", "b3", "4", "5", "b6", "7"] },
  "Persian":                  { group: "Exotic & World", intervals: [0, 1, 4, 5, 6, 8, 11],   degrees: ["1", "b2", "3", "4", "b5", "b6", "7"] },
  "Enigmatic":                { group: "Exotic & World", intervals: [0, 1, 4, 6, 8, 10, 11],  degrees: ["1", "b2", "3", "#4", "#5", "b7", "7"] },
  "Prometheus":               { group: "Exotic & World", intervals: [0, 2, 4, 6, 9, 10],      degrees: ["1", "2", "3", "#4", "6", "b7"] },
  "Spanish 8-Tone":           { group: "Exotic & World", intervals: [0, 1, 3, 4, 5, 6, 8, 10], degrees: ["1", "b2", "b3", "3", "4", "b5", "b6", "b7"] },
  "Hirajoshi":                { group: "Exotic & World", intervals: [0, 2, 3, 7, 8],          degrees: ["1", "2", "b3", "5", "b6"] },
  "In Sen":                   { group: "Exotic & World", intervals: [0, 1, 5, 7, 10],         degrees: ["1", "b2", "4", "5", "b7"] },
  "Iwato":                    { group: "Exotic & World", intervals: [0, 1, 5, 6, 10],         degrees: ["1", "b2", "4", "b5", "b7"] },
  "Kumoi":                    { group: "Exotic & World", intervals: [0, 2, 3, 7, 9],          degrees: ["1", "2", "b3", "5", "6"] },
  "Balinese Pelog":           { group: "Exotic & World", intervals: [0, 1, 3, 7, 8],          degrees: ["1", "b2", "b3", "5", "b6"] },
  "Ryukyu (Okinawan)":        { group: "Exotic & World", intervals: [0, 4, 5, 7, 11],         degrees: ["1", "3", "4", "5", "7"] },
};

// Chord shapes keyed by their semitone set, used to name the chords a scale
// contains once its tones are stacked in thirds. A shape that is not listed
// here is still shown, spelled out as bare intervals.
const INTERVAL_LABELS = ["1", "b2", "2", "b3", "3", "4", "b5", "5", "b6", "6", "b7", "7"];

// `upper` and `mark` drive the roman numeral: minor and diminished degrees are
// written in lower case, diminished takes a ring and augmented a plus.
const TRIAD_QUALITIES = {
  "0,4,7": { suffix: "",      upper: true,  mark: "" },
  "0,3,7": { suffix: "m",     upper: false, mark: "" },
  "0,3,6": { suffix: "dim",   upper: false, mark: "°" },
  "0,4,8": { suffix: "aug",   upper: true,  mark: "+" },
  "0,2,7": { suffix: "sus2",  upper: true,  mark: "" },
  "0,5,7": { suffix: "sus4",  upper: true,  mark: "" },
  "0,4,6": { suffix: "(b5)",  upper: true,  mark: "" },
  "0,3,8": { suffix: "m(#5)", upper: false, mark: "" },
};

const SEVENTH_QUALITIES = {
  "0,4,7,11": "maj7",
  "0,4,7,10": "7",
  "0,3,7,10": "m7",
  "0,3,6,10": "m7b5",
  "0,3,6,9":  "dim7",
  "0,3,7,11": "mMaj7",
  "0,4,8,11": "maj7#5",
  "0,4,8,10": "7#5",
  "0,4,6,10": "7b5",
  "0,3,6,11": "dim(maj7)",
  "0,4,7,9":  "6",
  "0,3,7,9":  "m6",
  "0,5,7,10": "7sus4",
  "0,2,7,10": "7sus2",
  "0,5,7,11": "maj7sus4",
  "0,2,7,11": "maj7sus2",
};

const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII"];

const TUNINGS = {
  "Standard (E A D G B E)": ["E", "A", "D", "G", "B", "E"],
  "Drop D (D A D G B E)":   ["D", "A", "D", "G", "B", "E"],
  "Half-step down":         ["D#", "G#", "C#", "F#", "A#", "D#"],
  "DADGAD":                 ["D", "A", "D", "G", "A", "D"],
  "Open G (D G D G B D)":   ["D", "G", "D", "G", "B", "D"],
  "Open D (D A D F# A D)":  ["D", "A", "D", "F#", "A", "D"],
  "All Fourths (E A D G C F)":         ["E", "A", "D", "G", "C", "F"],
  "All Fourths Low (D# G# C# F# B E)": ["D#", "G#", "C#", "F#", "B", "E"],
};

// Block-Chain modes (Mathemagician system): first 6 degrees form "the block",
// the 7th degree is "the chain" (the connector to the next octave block).
const BC_MODES = {
  "Major (Ionian)":  { intervals: [0, 2, 4, 5, 7, 9, 11],  degrees: ["1", "2", "3", "4", "5", "6", "7"] },
  "Dorian":          { intervals: [0, 2, 3, 5, 7, 9, 10],  degrees: ["1", "2", "b3", "4", "5", "6", "b7"] },
  "Phrygian":        { intervals: [0, 1, 3, 5, 7, 8, 10],  degrees: ["1", "b2", "b3", "4", "5", "b6", "b7"] },
  "Lydian":          { intervals: [0, 2, 4, 6, 7, 9, 11],  degrees: ["1", "2", "3", "#4", "5", "6", "7"] },
  "Mixolydian":      { intervals: [0, 2, 4, 5, 7, 9, 10],  degrees: ["1", "2", "3", "4", "5", "6", "b7"] },
  "Aeolian (Minor)": { intervals: [0, 2, 3, 5, 7, 8, 10],  degrees: ["1", "2", "b3", "4", "5", "b6", "b7"] },
  "Locrian":         { intervals: [0, 1, 3, 5, 6, 8, 10],  degrees: ["1", "b2", "b3", "4", "b5", "b6", "b7"] },
};

const BC_INTERVALS = {
  "Minor 3rd (b3)":      { semis: 3,  label: "b3" },
  "Major 3rd (3)":       { semis: 4,  label: "3" },
  "Perfect 4th (4)":     { semis: 5,  label: "4" },
  "Diminished 5th (b5)": { semis: 6,  label: "b5" },
  "Perfect 5th (5)":     { semis: 7,  label: "5" },
  "Minor 6th (b6)":      { semis: 8,  label: "b6" },
  "Major 6th (6)":       { semis: 9,  label: "6" },
  "Minor 7th (b7)":      { semis: 10, label: "b7" },
  "Major 7th (7)":       { semis: 11, label: "7" },
};

// Zone overlays: fret ranges (inclusive) in all-fourths tuning.
// Each zone is ~5 frets, matching the 5-fret repeating pattern of 4ths tuning.
const ZONES = [
  { from: 1,  to: 5,  fill: "var(--zone-1)" },
  { from: 6,  to: 10, fill: "var(--zone-2)" },
  { from: 11, to: 15, fill: "var(--zone-3)" },
];

const DEFAULT_FRETS = 15;

// --- State ---
const state = {
  mode: "scale",   // "scale" | "chord" | "arpeggio" | "blockchain"
  root: "A",
  scale: "Aeolian (Natural Minor)",
  chord: "Major",
  arpeggio: "Major Triad",
  bcView: "scale",           // "scale" | "intervals"
  bcMode: "Major (Ionian)",
  bcInterval: "Perfect 5th (5)",
  tuning: "All Fourths Low (D# G# C# F# B E)",
  showIntervals: false,
  showZones: false,
  showBlock: false,
  selectedBlocks: [],        // ids of blocks the user clicked to filter by
  // Scale a chord was loaded from, so the chord table survives the click that
  // switched the board over to one of its chords: { root, scale, mode } | null
  chordScale: null,
  extraStrings: 0,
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
      // Scales renamed when the modal/pentatonic families were added — map
      // old saved values over so a stored selection is not silently reset.
      const RENAMED_SCALES = {
        "Major (Ionian)": "Ionian (Major)",
        "Natural Minor": "Aeolian (Natural Minor)",
        "Pentatonic Major": "Major Pentatonic",
        "Pentatonic Minor": "Minor Pentatonic",
        "Blues": "Minor Blues",
      };
      if (RENAMED_SCALES[state.scale]) state.scale = RENAMED_SCALES[state.scale];
      if (!SCALES[state.scale]) state.scale = "Aeolian (Natural Minor)";
      // Numeric-only chord keys ("6", "9", "13") sorted ahead of every other
      // entry in the dropdown, so they were renamed — map old saved values over.
      const RENAMED_CHORDS = { "6": "6 (Major)", "9": "9 (Dominant)", "13": "13 (Dominant)" };
      if (RENAMED_CHORDS[state.chord]) state.chord = RENAMED_CHORDS[state.chord];
      if (!CHORDS[state.chord]) state.chord = "Major";
      if (!ARPEGGIOS[state.arpeggio]) state.arpeggio = "Major Triad";
      if (!BC_MODES[state.bcMode]) state.bcMode = "Major (Ionian)";
      if (!BC_INTERVALS[state.bcInterval]) state.bcInterval = "Perfect 5th (5)";
      if (!TUNINGS[state.tuning]) state.tuning = "All Fourths Low (D# G# C# F# B E)";
      if (![0, 2, 4, 6].includes(state.extraStrings)) state.extraStrings = 0;
      state.selectedBlocks = Array.isArray(state.selectedBlocks)
        ? state.selectedBlocks.filter(id => typeof id === "string")
        : [];
      const from = state.chordScale;
      state.chordScale = from && NOTES.includes(from.root)
        && (from.mode === "blockchain" ? BC_MODES[from.scale] : SCALES[from.scale])
        ? { root: from.root, scale: from.scale, mode: from.mode }
        : null;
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
  if (state.mode === "arpeggio") return ARPEGGIOS[state.arpeggio];
  if (state.bcView === "intervals") {
    const iv = BC_INTERVALS[state.bcInterval];
    return { intervals: [0, iv.semis], degrees: ["1", iv.label] };
  }
  return BC_MODES[state.bcMode];
}

function currentName() {
  if (state.mode === "scale") return state.scale;
  if (state.mode === "chord") return state.chord;
  if (state.mode === "arpeggio") return `${state.arpeggio} Arpeggio`;
  if (state.bcView === "intervals") return `${state.bcInterval} · Block-Chain`;
  return `${state.bcMode} · Block-Chain`;
}

// Is the given note the "chain" note (the 7th degree of a block-chain mode)?
function isChainNote(noteName) {
  if (state.mode !== "blockchain" || state.bcView !== "scale") return false;
  const def = BC_MODES[state.bcMode];
  if (!def) return false;
  const chainInterval = def.intervals[def.intervals.length - 1];
  const rootIdx = noteIndex(state.root);
  const targetIdx = noteIndex(noteName);
  return (targetIdx - rootIdx + 12) % 12 === chainInterval;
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
  const inBC = state.mode === "blockchain";
  document.getElementById("bcViewField").classList.toggle("hidden", !inBC);
  document.getElementById("bcModeField").classList.toggle("hidden", !(inBC && state.bcView === "scale"));
  document.getElementById("bcIntervalField").classList.toggle("hidden", !(inBC && state.bcView === "intervals"));
  document.getElementById("showIntervals").checked = state.showIntervals;
  document.getElementById("showZones").checked = state.showZones;
  document.getElementById("showBlock").checked = state.showBlock;
  const extraSel = document.getElementById("extraStrings");
  if (extraSel) extraSel.value = String(state.extraStrings || 0);
  // The chord table can change the selection behind the dropdowns' back.
  for (const [id, value] of [["scale", state.scale], ["chord", state.chord],
                             ["arpeggio", state.arpeggio], ["bcMode", state.bcMode],
                             ["bcInterval", state.bcInterval]]) {
    const sel = document.getElementById(id);
    if (sel && sel.options && sel.options.length) sel.value = value;
  }
  const bcViewSel = document.getElementById("bcView");
  if (bcViewSel) bcViewSel.value = state.bcView;
  const styleSel = document.getElementById("viewStyle");
  if (styleSel) styleSel.value = state.viewStyle;
  const colorSel = document.getElementById("colorMode");
  if (colorSel) colorSel.value = state.colorMode;
  const fretSel = document.getElementById("fretCount");
  if (fretSel) fretSel.value = String(state.fretCount);
}

// --- Populate selects ---
function renderRootButtons() {
  const container = document.getElementById("rootButtons");
  container.innerHTML = "";
  NOTES.forEach(n => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "root-btn" + (n === state.root ? " active" : "");
    btn.dataset.note = n;
    btn.textContent = n;
    btn.title = FLAT_EQUIV[n] ? `${n} / ${FLAT_EQUIV[n]}` : n;
    btn.addEventListener("click", () => {
      state.root = n;
      state.chordScale = null;
      clearBlockFilter();
      updateRootButtons();
      render();
    });
    container.appendChild(btn);
  });
}

function updateRootButtons() {
  document.querySelectorAll(".root-btn").forEach(b =>
    b.classList.toggle("active", b.dataset.note === state.root));
}

function shiftRoot(direction) {
  const idx = NOTES.indexOf(state.root);
  if (idx < 0) return;
  const next = (idx + direction + NOTES.length) % NOTES.length;
  state.root = NOTES[next];
  state.chordScale = null;
  clearBlockFilter();
  updateRootButtons();
  render();
}

function shiftSelection(direction) {
  let dict, key, selId;
  if (state.mode === "scale")          { dict = SCALES;    key = "scale";    selId = "scale"; }
  else if (state.mode === "chord")     { dict = CHORDS;    key = "chord";    selId = "chord"; }
  else if (state.mode === "arpeggio")  { dict = ARPEGGIOS; key = "arpeggio"; selId = "arpeggio"; }
  else if (state.mode === "blockchain") {
    if (state.bcView === "intervals") { dict = BC_INTERVALS; key = "bcInterval"; selId = "bcInterval"; }
    else                              { dict = BC_MODES;    key = "bcMode";     selId = "bcMode"; }
  } else return;

  const keys = Object.keys(dict);
  const idx = keys.indexOf(state[key]);
  if (idx < 0) return;
  const next = (idx + direction + keys.length) % keys.length;
  state[key] = keys[next];
  const sel = document.getElementById(selId);
  if (sel) sel.value = state[key];
  render();
}

// Fill a <select> from a definition dict, wrapping runs of entries that share
// a `group` in an <optgroup> so the long chord list stays scannable. Dicts
// without groups (scales, tunings) render as a plain flat list.
function fillSelect(sel, dict, selected) {
  let group;
  let target = sel;
  for (const [name, def] of Object.entries(dict)) {
    const g = def && !Array.isArray(def) ? def.group : undefined;
    if (g !== group) {
      group = g;
      target = sel;
      if (g) {
        const optgroup = document.createElement("optgroup");
        optgroup.label = g;
        sel.appendChild(optgroup);
        target = optgroup;
      }
    }
    target.appendChild(new Option(name, name));
  }
  sel.value = selected;
}

function populateSelects() {
  fillSelect(document.getElementById("scale"), SCALES, state.scale);
  fillSelect(document.getElementById("chord"), CHORDS, state.chord);
  fillSelect(document.getElementById("arpeggio"), ARPEGGIOS, state.arpeggio);
  fillSelect(document.getElementById("bcMode"), BC_MODES, state.bcMode);
  fillSelect(document.getElementById("bcInterval"), BC_INTERVALS, state.bcInterval);
  fillSelect(document.getElementById("tuning"), TUNINGS, state.tuning);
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
    const isRoot = i === 0;
    const isChain = !isRoot && isChainNote(n);
    chip.className = "note-chip" + (isRoot ? " root" : isChain ? " chain" : "");
    chip.textContent = state.showIntervals ? def.degrees[i] : n;
    const col = noteColor(n);
    if (col && !isRoot && !isChain) {
      chip.style.background = col;
      chip.style.borderColor = col;
      chip.style.color = "#1b1d21";
    }
    container.appendChild(chip);
  });
}

// --- Diatonic chords ---
// The chords a scale contains, built the usual way: from each degree, stack
// every other scale tone. Three tones give the triad, four the seventh — so
// sevenths are only offered for seven-note scales, since with six the fourth
// stacked tone lands back on the chord root.

// Semitones above the chord root for a stack of `count` tones starting at
// scale position `i`, wrapping round the octave.
function stackedShape(intervals, i, count) {
  const n = intervals.length;
  const root = intervals[i];
  const semis = [];
  for (let k = 0; k < count; k++) {
    const iv = intervals[(i + 2 * k) % n];
    semis.push(((iv - root) % 12 + 12) % 12);
  }
  return semis;
}

// Semitone set to the CHORDS entry that draws it, so a chord in the table can
// be loaded onto the board. Built on first use; the first entry to claim a
// shape keeps it, which favours the plain triads at the top of CHORDS.
let chordShapeIndex = null;
function chordEntryForShape(semis) {
  if (!chordShapeIndex) {
    chordShapeIndex = {};
    for (const [name, def] of Object.entries(CHORDS)) {
      const key = [...new Set(def.intervals.map(iv => ((iv % 12) + 12) % 12))]
        .sort((a, b) => a - b).join(",");
      if (!(key in chordShapeIndex)) chordShapeIndex[key] = name;
    }
  }
  return chordShapeIndex[[...semis].sort((a, b) => a - b).join(",")] ?? null;
}

function describeChord(rootIdx, semis, table) {
  // A stack that repeats a tone folded back on itself and is not a chord.
  if (new Set(semis).size !== semis.length) return null;
  const entry = table[semis.join(",")];
  const suffix = typeof entry === "string" ? entry : entry?.suffix;
  return {
    root: NOTES[rootIdx],
    // The CHORDS entry this shape matches, if any — that is what a click loads.
    chord: chordEntryForShape(semis),
    name: suffix === undefined
      ? `${NOTES[rootIdx]} (${semis.map(s => INTERVAL_LABELS[s]).join(" ")})`
      : NOTES[rootIdx] + suffix,
    notes: semis.map(s => NOTES[(rootIdx + s) % 12]),
    quality: typeof entry === "object" ? entry : null,
  };
}

// Degree labels carry their own accidental ("b7", "#4"), and the altered scale
// names its steps 9/11/13 — fold those back onto 2/4/6.
function romanNumeral(degreeLabel, quality) {
  const m = /^([b#]*)(\d+)/.exec(degreeLabel || "");
  if (!m) return "";
  const accidental = m[1].replace(/b/g, "♭").replace(/#/g, "♯");
  const step = (Number(m[2]) - 1) % 7;
  const numeral = quality && !quality.upper
    ? ROMAN_NUMERALS[step].toLowerCase()
    : ROMAN_NUMERALS[step];
  return accidental + numeral + (quality ? quality.mark : "");
}

// What the table harmonises. In chord mode that is the scale the loaded chord
// was picked from, not the chord itself, so the table stays on screen and can
// hand the board back.
function chordTableSource() {
  if (state.mode === "scale" && SCALES[state.scale]) {
    return { root: state.root, name: state.scale, def: SCALES[state.scale], mode: "scale" };
  }
  if (state.mode === "blockchain" && state.bcView === "scale" && BC_MODES[state.bcMode]) {
    return { root: state.root, name: state.bcMode, def: BC_MODES[state.bcMode], mode: "blockchain" };
  }
  if (state.mode === "chord" && state.chordScale) {
    const { root, scale, mode } = state.chordScale;
    const def = mode === "blockchain" ? BC_MODES[scale] : SCALES[scale];
    if (def) return { root, name: scale, def, mode };
  }
  return null;
}

function diatonicChords(source) {
  const def = source.def;
  const rootIdx = noteIndex(source.root);
  const intervals = def.intervals;
  const withSevenths = intervals.length >= 7;
  return intervals.map((iv, i) => {
    const chordRoot = (rootIdx + iv) % 12;
    const triad = describeChord(chordRoot, stackedShape(intervals, i, 3), TRIAD_QUALITIES);
    const seventh = withSevenths
      ? describeChord(chordRoot, stackedShape(intervals, i, 4), SEVENTH_QUALITIES)
      : null;
    return { degree: romanNumeral(def.degrees[i], triad && triad.quality), triad, seventh };
  });
}

// While a chord picked from the table is on the board, the scale it came from
// stays behind it in grey, so the chord reads as a shape sitting inside the
// scale rather than as a board of its own.
function chordBackdrop() {
  const from = state.mode === "chord" ? state.chordScale : null;
  if (!from) return null;
  const def = from.mode === "blockchain" ? BC_MODES[from.scale] : SCALES[from.scale];
  if (!def) return null;
  const rootIdx = noteIndex(from.root);
  return { root: from.root, notes: def.intervals.map(iv => NOTES[(rootIdx + iv) % 12]) };
}

// A greyed-out note has no degree in the chord that is on the board, but it is
// still worth naming: counted from the chord's root it reads as the tension it
// would be over that chord. Counting it from the scale instead would put two
// different "5"s on the same board.
function backdropDegree(noteName) {
  return INTERVAL_LABELS[(noteIndex(noteName) - noteIndex(state.root) + 12) % 12];
}

function isLoadedChord(cell) {
  return state.mode === "chord" && !!cell && !!cell.chord
    && state.root === cell.root && state.chord === cell.chord;
}

// Clicking a chord swaps the board over to it and remembers where it came
// from; clicking the one already loaded hands the board back to the scale.
function selectChord(source, cell) {
  if (isLoadedChord(cell)) return returnToScale();
  state.chordScale = { root: source.root, scale: source.name, mode: source.mode };
  state.mode = "chord";
  state.root = cell.root;
  state.chord = cell.chord;
  applyStateToControls();
  updateRootButtons();
  render();
}

function returnToScale() {
  const from = state.chordScale;
  if (!from) return;
  state.mode = from.mode;
  state.root = from.root;
  if (from.mode === "blockchain") { state.bcView = "scale"; state.bcMode = from.scale; }
  else state.scale = from.scale;
  state.chordScale = null;
  applyStateToControls();
  updateRootButtons();
  render();
}

// Only scales harmonise this way — a chord, an arpeggio or a bare interval
// has nothing to stack, so the table steps aside in those modes.
function renderDiatonicChords() {
  const section = document.getElementById("diatonicField");
  const host = document.getElementById("diatonicChords");
  if (!section || !host) return;
  const source = chordTableSource();
  section.classList.toggle("hidden", !source);
  if (!source) return;

  const title = document.getElementById("diatonicTitle");
  const hint = document.getElementById("diatonicHint");
  if (title) title.textContent = `Chords in ${source.root} ${source.name}`;
  if (hint) {
    hint.textContent = state.mode === "chord"
      ? "click the lit chord to go back to the scale"
      : "click a chord to load it on the board";
  }

  const rows = diatonicChords(source);
  const withSevenths = rows.some(r => r.seventh);
  // Degrees run across rather than down, so the chords sit under the board in
  // the same left-to-right order the roots climb the neck.
  const lines = [
    { label: "Degree",  kind: "degree", cells: rows.map(r => ({ name: r.degree })) },
    { label: "Triad",   kind: "chord",  cells: rows.map(r => r.triad) },
  ];
  if (withSevenths) {
    lines.push({ label: "Seventh", kind: "chord", cells: rows.map(r => r.seventh) });
  }

  const table = document.createElement("table");
  const body = document.createElement("tbody");
  lines.forEach(line => {
    const tr = document.createElement("tr");
    const head = document.createElement("th");
    head.textContent = line.label;
    tr.appendChild(head);
    line.cells.forEach((cell, i) => {
      const td = document.createElement("td");
      const playable = line.kind === "chord" && cell && cell.chord;
      // The tonic's degree label wears the root colour the board gives the root.
      td.className = line.kind + (i === 0 && line.kind === "degree" ? " tonic" : "")
        + (playable ? " playable" : "") + (isLoadedChord(cell) ? " loaded" : "");
      td.textContent = cell ? cell.name : "—";
      // The notes are what the table is really about; keep them a hover away
      // rather than widening every cell.
      if (cell && cell.notes) {
        td.title = playable
          ? `${cell.notes.join(" ")} — click to put ${cell.name} on the board`
          : `${cell.notes.join(" ")} — no chord shape of this name to show`;
      }
      if (playable) td.addEventListener("click", () => selectChord(source, cell));
      tr.appendChild(td);
    });
    body.appendChild(tr);
  });
  table.appendChild(body);

  host.innerHTML = "";
  host.appendChild(table);
}

// --- Block filter ---
// A block is identified by the string it is anchored on and its anchor fret,
// never by its on-screen position, so a selection survives a change to the
// fret count or to the number of padded strings.
function blockId(absString, anchorFret) {
  return `${absString}:${anchorFret}`;
}

// Every 2-string × 5-fret tile that contains a root anchor, including tiles
// whose anchor or upper string falls outside the visible board. Ordered from
// the lowest string up, so upper blocks paint (and are clicked) on top.
function computeBlocks(tuning, numStrings, pad, rootIdx, fretCount) {
  const blocks = [];
  // visS = "lower" (root) string of the block; block's upper string is visS-1.
  // visS = numStrings  → phantom lower string below the board (upper visible).
  // visS = 0           → top string is the lower; upper string is phantom
  //                      above the board (only the top string portion shows).
  for (let visS = numStrings; visS >= 0; visS--) {
    const openIdx = visS === numStrings
      ? (noteIndex(tuning[0]) - 5 + 12) % 12
      : noteIndex(tuning[numStrings - 1 - visS]);
    for (let f = -4; f <= fretCount; f++) {
      if (((openIdx + f) % 12 + 12) % 12 !== rootIdx) continue;
      const startFret = Math.max(1, f);
      const endFret = Math.min(fretCount, f + 4);
      if (startFret > endFret) continue;
      const upperVis = visS - 1;
      const lowerOnBoard = visS < numStrings;
      const upperOnBoard = upperVis >= 0;
      if (!lowerOnBoard && !upperOnBoard) continue;
      blocks.push({
        // Padded strings are prepended, so subtracting the pad keeps the id
        // pinned to the same physical string as padding is added or removed.
        id: blockId(numStrings - 1 - visS - pad, f),
        visS, upperVis, startFret, endFret, lowerOnBoard, upperOnBoard,
      });
    }
  }
  return blocks;
}

function isBlockSelected(id) {
  return state.selectedBlocks.includes(id);
}

function toggleBlock(id) {
  const i = state.selectedBlocks.indexOf(id);
  if (i >= 0) state.selectedBlocks.splice(i, 1);
  else state.selectedBlocks.push(id);
  render();
}

// Block anchors move with the root and with the tuning, so a filter picked in
// one key means nothing in another — drop it when either changes.
function clearBlockFilter() {
  if (!state.selectedBlocks.length) return false;
  state.selectedBlocks = [];
  return true;
}

function updateBlockFilterUI() {
  const field = document.getElementById("blockFilterField");
  const hint = document.getElementById("blockHint");
  const btn = document.getElementById("clearBlocks");
  if (!field || !hint || !btn) return;
  const n = state.selectedBlocks.length;
  field.classList.toggle("hidden", !state.showBlock);
  hint.classList.toggle("hidden", n > 0);
  btn.classList.toggle("hidden", n === 0);
  btn.textContent = `Clear filter (${n})`;
}

// --- Render fretboard SVG ---
function renderFretboard() {
  const baseTuning = TUNINGS[state.tuning]; // index 0 = low E (6th string)
  const pad = Math.max(0, Number(state.extraStrings) || 0);
  // Pad-mode continues the pattern in 4ths (5 semis between adjacent strings)
  // above the highest and below the lowest tuned string.
  const tuning = baseTuning.slice();
  for (let i = 0; i < pad; i++) {
    tuning.unshift(NOTES[(noteIndex(tuning[0]) - 5 + 12) % 12]);
    tuning.push(NOTES[(noteIndex(tuning[tuning.length - 1]) + 5) % 12]);
  }
  const notes = new Set(currentNotes());
  const rootName = NOTES[noteIndex(state.root)];

  // Scale tones the chord leaves out, drawn behind it in grey.
  const backdrop = chordBackdrop();
  const ghosts = new Set(backdrop ? backdrop.notes.filter(n => !notes.has(n)) : []);
  // Blocks are anchored to the key rather than to each chord in it, so browsing
  // the scale's chords leaves the grid — and any blocks picked out on it — put.
  const blockRootIdx = noteIndex(backdrop ? backdrop.root : rootName);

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

  // Zone overlays — translucent fret-range bands over the board background.
  if (state.showZones) {
    ZONES.forEach(z => {
      const from = z.from;
      const to = Math.min(z.to, state.fretCount);
      if (from > state.fretCount) return;
      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", marginLeft + (from - 1) * fretWidth);
      rect.setAttribute("y", marginTop - 2);
      rect.setAttribute("width", (to - from + 1) * fretWidth);
      rect.setAttribute("height", stringSpacing * (numStrings - 1) + 4);
      rect.setAttribute("style", `fill: ${z.fill}`);
      svg.appendChild(rect);
    });
  }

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

  // Blocks are worked out before the notes are drawn so that, when a filter is
  // active, notes outside the selected blocks can be dimmed as they are laid
  // down. A filter whose blocks have all scrolled off the board is ignored
  // rather than greying out the whole neck.
  const blocks = state.showBlock
    ? computeBlocks(tuning, numStrings, pad, blockRootIdx, state.fretCount)
    : [];
  const activeBlocks = blocks.filter(b => isBlockSelected(b.id));
  const filtering = activeBlocks.length > 0;
  const inActiveBlock = (visS, fret) => activeBlocks.some(b =>
    fret >= b.startFret && fret <= b.endFret &&
    ((b.lowerOnBoard && visS === b.visS) || (b.upperOnBoard && visS === b.upperVis)));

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
      const ghost = !notes.has(noteAtFret);
      if (ghost && !ghosts.has(noteAtFret)) continue;

      // Nut notes drawn just before fret 1; fretted notes centered between frets
      const x = f === 0
        ? marginLeft - 22
        : marginLeft + (f - 0.5) * fretWidth;

      const isRoot = !ghost && noteAtFret === rootName;
      const isChain = !isRoot && isChainNote(noteAtFret);
      // Open notes sit off the board proper, so they belong to no block and
      // fade with everything else while a filter is on.
      const dim = ghost || (filtering && !inActiveBlock(s, f));

      // In block-chain scale mode the chain degree gets its own color and
      // overrides the palette; in intervals mode the palette still applies.
      // A dimmed note takes its grey from the stylesheet, not the palette.
      const paletteColor = isChain || dim ? null : noteColor(noteAtFret);
      const roleClass = (isRoot ? " root" : isChain ? " chain" : "") + (dim ? " dim" : "");

      if (state.viewStyle === "checker" && f > 0) {
        const rect = document.createElementNS(svgNS, "rect");
        rect.setAttribute("x", marginLeft + (f - 1) * fretWidth + 2);
        rect.setAttribute("y", y - cellHeight / 2);
        rect.setAttribute("width", fretWidth - 4);
        rect.setAttribute("height", cellHeight);
        rect.setAttribute("rx", 2);
        rect.setAttribute("class", "note-cell" + roleClass);
        if (paletteColor) rect.setAttribute("style", `fill: ${paletteColor}`);
        svg.appendChild(rect);
      } else {
        const dot = document.createElementNS(svgNS, "circle");
        dot.setAttribute("cx", x);
        dot.setAttribute("cy", y);
        dot.setAttribute("r", 11);
        dot.setAttribute("class", "note-dot" + roleClass);
        if (paletteColor) dot.setAttribute("style", `fill: ${paletteColor}`);
        svg.appendChild(dot);
      }

      const text = document.createElementNS(svgNS, "text");
      text.setAttribute("x", x);
      text.setAttribute("y", y);
      text.setAttribute("class", "note-text" + (dim ? " dim" : ""));
      text.textContent = !state.showIntervals ? noteAtFret
        : ghost ? backdropDegree(noteAtFret)
        : degreeFor(noteAtFret);
      svg.appendChild(text);
    }
  }

  // Block outlines — clicking one toggles it into the block filter, which
  // dims every note outside the selected blocks. Drawn last so the outlines
  // sit above the notes and take the clicks.
  if (state.showBlock) {
    blocks.forEach(b => {
      const x = marginLeft + (b.startFret - 1) * fretWidth + 2;
      const w = (b.endFret - b.startFret + 1) * fretWidth - 4;
      let yTop, height;
      if (b.lowerOnBoard && b.upperOnBoard) {
        yTop = marginTop + b.upperVis * stringSpacing - cellHeight / 2;
        height = stringSpacing + cellHeight;
      } else if (b.lowerOnBoard) {
        // upper is phantom above board — show only the lower string row
        yTop = marginTop + b.visS * stringSpacing - cellHeight / 2;
        height = cellHeight;
      } else {
        // lower is phantom below board — show only the upper string row
        yTop = marginTop + b.upperVis * stringSpacing - cellHeight / 2;
        height = cellHeight;
      }
      const selected = isBlockSelected(b.id);
      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", x);
      rect.setAttribute("y", yTop);
      rect.setAttribute("width", w);
      rect.setAttribute("height", height);
      rect.setAttribute("rx", 8);
      rect.setAttribute("ry", 8);
      rect.setAttribute("class", "block-outline"
        + (selected ? " selected" : filtering ? " faded" : ""));
      const tip = document.createElementNS(svgNS, "title");
      tip.textContent = selected
        ? "Click to drop this block from the filter"
        : "Click to filter the board down to this block";
      rect.appendChild(tip);
      rect.addEventListener("click", () => toggleBlock(b.id));
      svg.appendChild(rect);
    });
  }

  const container = document.getElementById("fretboard");
  container.innerHTML = "";
  container.appendChild(svg);
}

// --- Wire up ---
function render() {
  renderInfo();
  renderDiatonicChords();
  renderFretboard();
  updateBlockFilterUI();
  saveSettings();
}

function init() {
  loadSettings();
  applyStateToControls();
  populateSelects();
  renderRootButtons();

  document.addEventListener("keydown", e => {
    const t = e.target;
    if (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA") return;
    if (e.key === "ArrowLeft")       { e.preventDefault(); shiftRoot(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); shiftRoot(1); }
    else if (e.key === "ArrowUp")    { e.preventDefault(); shiftSelection(-1); }
    else if (e.key === "ArrowDown")  { e.preventDefault(); shiftSelection(1); }
    else if (e.key === "Escape")     { if (clearBlockFilter()) render(); }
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
      // Picking a mode by hand abandons the scale a table chord came from.
      state.chordScale = null;
      applyStateToControls();
      render();
    });
  });

  document.getElementById("bcView").addEventListener("change", e => {
    state.bcView = e.target.value;
    applyStateToControls();
    render();
  });
  document.getElementById("bcMode").addEventListener("change", e => {
    state.bcMode = e.target.value; render();
  });
  document.getElementById("bcInterval").addEventListener("change", e => {
    state.bcInterval = e.target.value; render();
  });

  document.getElementById("tuning").addEventListener("change", e => {
    state.tuning = e.target.value; clearBlockFilter(); render();
  });
  document.getElementById("showIntervals").addEventListener("change", e => {
    state.showIntervals = e.target.checked; render();
  });
  document.getElementById("showZones").addEventListener("change", e => {
    state.showZones = e.target.checked; render();
  });
  document.getElementById("showBlock").addEventListener("change", e => {
    // The filter is kept, not cleared — it simply pauses while the blocks are
    // hidden and comes back with them.
    state.showBlock = e.target.checked; render();
  });
  document.getElementById("clearBlocks").addEventListener("click", () => {
    if (clearBlockFilter()) render();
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
  document.getElementById("extraStrings").addEventListener("change", e => {
    state.extraStrings = Number(e.target.value); render();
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

// --- Looper ---
// Records mic input via an AudioWorklet into an AudioBuffer, then plays it back
// with a looping AudioBufferSourceNode. First recording defines the loop length.
// Subsequent layers are placed at the record-press offset within the loop so they
// stay in phase, and scheduled to start on the next loop boundary.
const looper = {
  audioCtx: null,
  stream: null,
  source: null,
  workletNode: null,
  monitorGain: null,
  recording: false,
  buffer: [],
  baseLength: 0,       // samples
  loopStartTime: 0,    // AudioContext time at which loop cycle 0 began
  recStartTime: 0,
  layers: [],
  nextLayerId: 1,
};

const LOOP_WORKLET = `
class LooperRec extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0];
    if (input && input[0]) this.port.postMessage(input[0].slice(0));
    return true;
  }
}
registerProcessor("looper-rec", LooperRec);
`;

async function loopEnsureCtx() {
  if (!looper.audioCtx) {
    if (!metronome.audioCtx) {
      metronome.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    looper.audioCtx = metronome.audioCtx;
    const blob = new Blob([LOOP_WORKLET], { type: "application/javascript" });
    await looper.audioCtx.audioWorklet.addModule(URL.createObjectURL(blob));
  }
  if (looper.audioCtx.state === "suspended") await looper.audioCtx.resume();
}

async function loopEnsureMic() {
  if (looper.stream) return;
  try {
    looper.stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    });
  } catch (e) {
    alert("Microphone access denied: " + e.message);
    throw e;
  }
  const ctx = looper.audioCtx;
  looper.source = ctx.createMediaStreamSource(looper.stream);
  looper.monitorGain = ctx.createGain();
  looper.monitorGain.gain.value = document.getElementById("loopMonitor").checked ? 1 : 0;
  looper.source.connect(looper.monitorGain).connect(ctx.destination);

  looper.workletNode = new AudioWorkletNode(ctx, "looper-rec");
  looper.workletNode.port.onmessage = e => {
    if (looper.recording) looper.buffer.push(e.data);
  };
  looper.source.connect(looper.workletNode);
  // Worklet outputs silence, but must be connected so process() gets pulled.
  looper.workletNode.connect(ctx.destination);
}

async function loopToggleRec() {
  try {
    await loopEnsureCtx();
    await loopEnsureMic();
  } catch { return; }
  if (looper.recording) loopStopRec(); else loopStartRec();
}

function loopStartRec() {
  looper.buffer = [];
  looper.recStartTime = looper.audioCtx.currentTime;
  looper.recording = true;
  updateLoopUI();
}

function loopStopRec() {
  if (!looper.recording) return;
  looper.recording = false;
  const ctx = looper.audioCtx;
  const sr = ctx.sampleRate;
  const chunks = looper.buffer;
  looper.buffer = [];

  const totalLen = chunks.reduce((a, c) => a + c.length, 0);
  if (totalLen === 0) { updateLoopUI(); return; }

  let length, phase = 0, startAt;
  const now = ctx.currentTime;
  if (looper.layers.length === 0) {
    length = totalLen;
    looper.baseLength = length;
    looper.loopStartTime = now + 0.05;
    startAt = looper.loopStartTime;
  } else {
    length = looper.baseLength;
    const loopSec = length / sr;
    const recOffset = ((looper.recStartTime - looper.loopStartTime) % loopSec + loopSec) % loopSec;
    phase = Math.round(recOffset * sr);
    const elapsed = now - looper.loopStartTime;
    const cyclesAhead = Math.max(1, Math.ceil((elapsed + 0.02) / loopSec));
    startAt = looper.loopStartTime + cyclesAhead * loopSec;
  }

  const audioBuffer = ctx.createBuffer(1, length, sr);
  const data = audioBuffer.getChannelData(0);
  let p = phase;
  let remaining = Math.min(totalLen, length);
  for (const chunk of chunks) {
    if (remaining <= 0) break;
    const take = Math.min(chunk.length, remaining);
    for (let i = 0; i < take; i++) {
      data[p] = chunk[i];
      p = (p + 1) % length;
    }
    remaining -= take;
  }

  const layer = {
    id: looper.nextLayerId++,
    buffer: audioBuffer,
    gain: ctx.createGain(),
    source: null,
    muted: false,
  };
  layer.gain.connect(ctx.destination);
  looper.layers.push(layer);
  loopPlayLayer(layer, startAt);
  renderLoopLayers();
  updateLoopUI();
}

function loopPlayLayer(layer, startAt) {
  if (layer.source) { try { layer.source.stop(); } catch {} }
  const src = looper.audioCtx.createBufferSource();
  src.buffer = layer.buffer;
  src.loop = true;
  src.connect(layer.gain);
  src.start(startAt);
  layer.source = src;
}

function loopMuteToggle(layer) {
  layer.muted = !layer.muted;
  layer.gain.gain.value = layer.muted ? 0 : 1;
  renderLoopLayers();
}

function loopDeleteLayer(layer) {
  if (layer.source) { try { layer.source.stop(); } catch {} }
  looper.layers = looper.layers.filter(l => l !== layer);
  if (looper.layers.length === 0) looper.baseLength = 0;
  renderLoopLayers();
  updateLoopUI();
}

function loopClearAll() {
  if (looper.recording) { looper.recording = false; looper.buffer = []; }
  looper.layers.forEach(l => { try { l.source?.stop(); } catch {} });
  looper.layers = [];
  looper.baseLength = 0;
  renderLoopLayers();
  updateLoopUI();
}

function renderLoopLayers() {
  const container = document.getElementById("loopLayers");
  container.innerHTML = "";
  looper.layers.forEach((layer, i) => {
    const row = document.createElement("div");
    row.className = "loop-layer" + (layer.muted ? " muted" : "");

    const name = document.createElement("span");
    name.className = "loop-layer-name";
    name.textContent = `Layer ${i + 1}`;
    row.appendChild(name);

    const muteBtn = document.createElement("button");
    muteBtn.className = "loop-layer-btn";
    muteBtn.textContent = layer.muted ? "Unmute" : "Mute";
    muteBtn.addEventListener("click", () => loopMuteToggle(layer));
    row.appendChild(muteBtn);

    const delBtn = document.createElement("button");
    delBtn.className = "loop-layer-btn danger";
    delBtn.textContent = "×";
    delBtn.title = "Delete layer";
    delBtn.addEventListener("click", () => loopDeleteLayer(layer));
    row.appendChild(delBtn);

    container.appendChild(row);
  });
}

function updateLoopUI() {
  const btn = document.getElementById("loopRec");
  const status = document.getElementById("loopStatus");
  btn.textContent = looper.recording ? "Stop" : "Record";
  btn.classList.toggle("recording", looper.recording);

  if (looper.recording) {
    status.textContent = "Recording…";
  } else if (looper.layers.length === 0) {
    status.textContent = "Click Record to start";
  } else {
    const sr = looper.audioCtx ? looper.audioCtx.sampleRate : 44100;
    const secs = (looper.baseLength / sr).toFixed(2);
    const n = looper.layers.length;
    status.textContent = `Loop: ${secs}s · ${n} layer${n === 1 ? "" : "s"}`;
  }
}

function loopInit() {
  document.getElementById("loopRec").addEventListener("click", loopToggleRec);
  document.getElementById("loopClear").addEventListener("click", loopClearAll);
  document.getElementById("loopMonitor").addEventListener("change", e => {
    if (looper.monitorGain) looper.monitorGain.gain.value = e.target.checked ? 1 : 0;
  });
  updateLoopUI();
}

// Bootstrap: metronome const must exist before init() runs loadSettings,
// which reads metronome state.
metInit();
loopInit();
init();
applyMetronomeToControls();
