// Yamaha's standard British (Baroque/English) alto chart, F4–G6.
// Fingering strings: thumb hole 0, then front holes 1–7.
// x covered, o open, h half-covered, p pinched.
const notes = [
  { note: "F", octave: 4, pc: 5, fingering: "xxxxxxxx" },
  { note: "F♯", alt: "G♭", octave: 4, pc: 6, fingering: "xxxxxxxh" },
  { note: "G", octave: 4, pc: 7, fingering: "xxxxxxxo" },
  { note: "G♯", alt: "A♭", octave: 4, pc: 8, fingering: "xxxxxxho" },
  { note: "A", octave: 4, pc: 9, fingering: "xxxxxxoo" },
  { note: "A♯", alt: "B♭", octave: 4, pc: 10, fingering: "xxxxxoxx" },
  { note: "B", octave: 4, pc: 11, fingering: "xxxxoxxo" },
  { note: "C", octave: 5, pc: 0, fingering: "xxxxoooo" },
  { note: "C♯", alt: "D♭", octave: 5, pc: 1, fingering: "xxxoxxho" },
  { note: "D", octave: 5, pc: 2, fingering: "xxxooooo" },
  { note: "D♯", alt: "E♭", octave: 5, pc: 3, fingering: "xxoxxooo" },
  { note: "E", octave: 5, pc: 4, fingering: "xxoooooo" },
  { note: "F", octave: 5, pc: 5, fingering: "xoxooooo" },
  { note: "F♯", alt: "G♭", octave: 5, pc: 6, fingering: "oxxooooo" },
  { note: "G", octave: 5, pc: 7, fingering: "ooxooooo" },
  { note: "G♯", alt: "A♭", octave: 5, pc: 8, fingering: "ooxxxxxo" },
  { note: "A", octave: 5, pc: 9, fingering: "pxxxxxoo" },
  { note: "A♯", alt: "B♭", octave: 5, pc: 10, fingering: "pxxxxoxo" },
  { note: "B", octave: 5, pc: 11, fingering: "pxxxoxoo" },
  { note: "C", octave: 6, pc: 0, fingering: "pxxxoooo" },
  { note: "C♯", alt: "D♭", octave: 6, pc: 1, fingering: "pxxoxooo" },
  { note: "D", octave: 6, pc: 2, fingering: "pxxooooo" },
  { note: "D♯", alt: "E♭", octave: 6, pc: 3, fingering: "pxxooxxo" },
  { note: "E", octave: 6, pc: 4, fingering: "pxxoxxoo" },
  { note: "F", octave: 6, pc: 5, fingering: "pxooxxoo" },
  { note: "F♯", alt: "G♭", octave: 6, pc: 6, fingering: "pxoxxoxo", bell: true },
  { note: "G", octave: 6, pc: 7, fingering: "pxoxxoxo" }
];

const keys = [
  { label: "C major", names: ["C", "D", "E", "F", "G", "A", "B"] },
  { label: "G major", names: ["G", "A", "B", "C", "D", "E", "F♯"] },
  { label: "D major", names: ["D", "E", "F♯", "G", "A", "B", "C♯"] },
  { label: "A major", names: ["A", "B", "C♯", "D", "E", "F♯", "G♯"] },
  { label: "E major", names: ["E", "F♯", "G♯", "A", "B", "C♯", "D♯"] },
  { label: "B major", names: ["B", "C♯", "D♯", "E", "F♯", "G♯", "A♯"] },
  { label: "F♯ major", names: ["F♯", "G♯", "A♯", "B", "C♯", "D♯", "E♯"] },
  { label: "D♭ major", names: ["D♭", "E♭", "F", "G♭", "A♭", "B♭", "C"] },
  { label: "A♭ major", names: ["A♭", "B♭", "C", "D♭", "E♭", "F", "G"] },
  { label: "E♭ major", names: ["E♭", "F", "G", "A♭", "B♭", "C", "D"] },
  { label: "B♭ major", names: ["B♭", "C", "D", "E♭", "F", "G", "A"] },
  { label: "F major", names: ["F", "G", "A", "B♭", "C", "D", "E"] },
  { label: "A minor", names: ["A", "B", "C", "D", "E", "F", "G"] },
  { label: "E minor", names: ["E", "F♯", "G", "A", "B", "C", "D"] },
  { label: "B minor", names: ["B", "C♯", "D", "E", "F♯", "G", "A"] },
  { label: "F♯ minor", names: ["F♯", "G♯", "A", "B", "C♯", "D", "E"] },
  { label: "C♯ minor", names: ["C♯", "D♯", "E", "F♯", "G♯", "A", "B"] },
  { label: "G♯ minor", names: ["G♯", "A♯", "B", "C♯", "D♯", "E", "F♯"] },
  { label: "D♯ minor", names: ["D♯", "E♯", "F♯", "G♯", "A♯", "B", "C♯"] },
  { label: "B♭ minor", names: ["B♭", "C", "D♭", "E♭", "F", "G♭", "A♭"] },
  { label: "F minor", names: ["F", "G", "A♭", "B♭", "C", "D♭", "E♭"] },
  { label: "C minor", names: ["C", "D", "E♭", "F", "G", "A♭", "B♭"] },
  { label: "G minor", names: ["G", "A", "B♭", "C", "D", "E♭", "F"] },
  { label: "D minor", names: ["D", "E", "F", "G", "A", "B♭", "C"] }
];

const pitchClasses = { C: 0, "C♯": 1, "D♭": 1, D: 2, "D♯": 3, "E♭": 3, E: 4, "E♯": 5, F: 5, "F♯": 6, "G♭": 6, G: 7, "G♯": 8, "A♭": 8, A: 9, "A♯": 10, "B♭": 10, B: 11 };
const bands = [
  { label: "First octave", range: "F4–E5", from: 0, to: 12 },
  { label: "Second octave", range: "F5–E6", from: 12, to: 24 },
  { label: "Upper register", range: "F6–G6", from: 24, to: 27 }
];

const chart = document.querySelector("#chart");
const keyFilter = document.querySelector("#key-filter");
const count = document.querySelector("#result-count");

keyFilter.innerHTML = `
  <option value="">Chromatic — all notes</option>
  <optgroup label="Major">${keys.slice(0, 12).map((key, index) => `<option value="${index}">${key.label}</option>`).join("")}</optgroup>
  <optgroup label="Natural minor">${keys.slice(12).map((key, index) => `<option value="${index + 12}">${key.label}</option>`).join("")}</optgroup>`;

function stateClass(state) {
  return state === "x" ? "covered" : state === "h" ? "half" : state === "p" ? "pinched" : "open";
}

function circle(x, y, state, radius = 4) {
  const kind = stateClass(state);
  if (state === "h") {
    return `<g><circle class="tone-hole" cx="${x}" cy="${y}" r="${radius}"/><path class="tone-half-a" d="M${x} ${y-radius} A${radius} ${radius} 0 0 0 ${x} ${y+radius} Z"/></g>`;
  }
  if (state === "p") {
    return `<g><circle class="tone-hole covered" cx="${x}" cy="${y}" r="${radius}"/><path d="M${x} ${y-radius} A${radius} ${radius} 0 0 1 ${x+radius} ${y} L${x} ${y}Z" fill="var(--paper)"/></g>`;
  }
  return `<circle class="tone-hole ${kind}" cx="${x}" cy="${y}" r="${radius}"/>`;
}

function recorderSvg(note) {
  const s = [...note.fingering];
  const y = [91, 111, 132, 155, 177, 201, 224];
  const front = s.slice(1).map((state, index) => {
    if (index < 5) return circle(42, y[index], state, 4);
    const secondState = state === "h" ? "o" : state;
    return circle(38.5, y[index], state, 3.1) + circle(46.5, y[index], secondState, 3.1);
  }).join("");

  return `<svg class="recorder-svg" viewBox="0 0 84 250" role="img" aria-label="Fingering diagram">
    <path class="recorder-body" d="M29 8 Q42 1 55 8 L59 20 L58 51 Q56 60 55 66 L55 72 L59 77 L58 83 L54 87 L53 213 Q54 220 61 231 L59 240 Q42 246 25 240 L23 231 Q30 220 31 213 L30 87 L26 83 L25 77 L29 72 L29 66 Q27 60 26 51 L25 20Z"/>
    <path class="recorder-detail" d="M28 28H57 M27 33H57 M29 66H55 M27 72H57 M28 82H56 M30 87H54 M29 215H55 M25 231H59 M24 236H60"/>
    <path class="recorder-detail" d="M35 16H50V31Q42 37 35 31Z"/>
    <line class="thumb-guide" x1="22" y1="91" x2="30" y2="91"/>
    <line class="hand-divider" x1="32" y1="143" x2="52" y2="143"/>
    ${circle(16, 91, s[0], 4.5)}
    ${front}
    <ellipse class="bell-cover${note.bell ? " covered" : ""}" cx="42" cy="243" rx="4" ry="2.5"/>
  </svg>`;
}

function spellingFor(note, selectedKey) {
  if (!selectedKey) return { main: note.note, alt: note.alt };
  return { main: selectedKey.names.find(name => pitchClasses[name] === note.pc) || note.note };
}

function noteCard(note, selectedKey, index) {
  const spelling = spellingFor(note, selectedKey);
  return `<article class="note-card" style="animation-delay:${Math.min(index * 14, 100)}ms">
    <div class="note-identity">
      <span class="note-name">${spelling.main}<sup>${note.octave}</sup></span>
      ${spelling.alt ? `<span class="note-alt">${spelling.alt}</span>` : ""}
    </div>
    <div class="fingering">${recorderSvg(note)}</div>
  </article>`;
}

function render() {
  const selectedKey = keyFilter.value === "" ? null : keys[Number(keyFilter.value)];
  const allowed = selectedKey ? new Set(selectedKey.names.map(name => pitchClasses[name])) : null;
  let total = 0;

  chart.innerHTML = bands.map(band => {
    const visible = notes.slice(band.from, band.to).filter(note => !allowed || allowed.has(note.pc));
    total += visible.length;
    return `<section class="octave-band" aria-labelledby="band-${band.from}">
      <div class="octave-heading"><h2 id="band-${band.from}">${band.label}</h2><span>${band.range}</span></div>
      <div class="octave-row" style="--columns:${visible.length}">${visible.map((note, index) => noteCard(note, selectedKey, index)).join("")}</div>
    </section>`;
  }).join("");

  count.textContent = `${selectedKey ? selectedKey.label : "Chromatic"} · ${total}`;
}

keyFilter.addEventListener("change", render);

render();
