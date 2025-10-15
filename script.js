const colorBox = document.getElementById('colorBox');
const changeBtn = document.getElementById('changeColorBtn');
const resetBtn = document.getElementById('resetBtn');

const defaultColor = '#0000FF';
const palette = [
  '#fca5a5',
  '#fdba74',
  '#fcd34d',
  '#728370',
  '#93c5fd',
  '#c4b5fd',
  '#f9a8d4',
  '#0000FF',
];

function pickRandomColor(previous) {
  if (palette.length <= 1) return palette[0];
  let color = previous;
  while (color === previous) {
    const idx = Math.floor(Math.random() * palette.length);
    color = palette[idx];
  }
  return color;
}

function setBoxColor(color) {
  colorBox.style.backgroundColor = color;
  colorBox.setAttribute('aria-label', `Color box with background ${color}`);
}

changeBtn.addEventListener('click', () => {
  const current = getComputedStyle(colorBox).backgroundColor;
  const next = pickRandomColor(current);
  setBoxColor(next);
});

resetBtn.addEventListener('click', () => setBoxColor(defaultColor));

setBoxColor(defaultColor);


