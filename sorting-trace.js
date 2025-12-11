// sorting-trace.js
// Implementa los métodos Burbuja, Selección e Inserción con trazas y medición de tiempo en nanosegundos.

function now() {
  return Number(process.hrtime.bigint()); // nanosegundos (Number es seguro para demostraciones)
}

// --- UTILIDADES ---
function clone(a) { return a.slice(); }

// --- MÉTODO BURBUJA (con trazas) ---
function bubbleSortTrace(original) {
  const a = clone(original);
  const steps = [];
  const start = now();

  const n = a.length;
  for (let i = 0; i < n; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      steps.push({ action: `comparar índice ${j} y ${j+1}`, array: clone(a) });
      if (a[j] > a[j+1]) {
        [a[j], a[j+1]] = [a[j+1], a[j]];
        swapped = true;
        steps.push({ action: `intercambiar índice ${j} y ${j+1}`, array: clone(a) });
      }
    }
    steps.push({ action: `fin de pasada ${i}`, array: clone(a) });
    if (!swapped) break;
  }

  const time = now() - start;
  return { sorted: a, steps, time };
}

// --- MÉTODO SELECCIÓN (con trazas) ---
function selectionSortTrace(original) {
  const a = clone(original);
  const steps = [];
  const start = now();

  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push({ action: `inicio pasada ${i}, asumir minIdx=${minIdx}`, array: clone(a) });
    for (let j = i + 1; j < n; j++) {
      steps.push({ action: `comparar índice ${j} con minIdx=${minIdx}`, array: clone(a) });
      if (a[j] < a[minIdx]) {
        minIdx = j;
        steps.push({ action: `nuevo minIdx=${minIdx}`, array: clone(a) });
      }
    }
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      steps.push({ action: `intercambiar índice ${i} y ${minIdx}`, array: clone(a) });
    } else {
      steps.push({ action: `no se requiere intercambio en la pasada ${i}`, array: clone(a) });
    }
  }

  const time = now() - start;
  return { sorted: a, steps, time };
}

// --- MÉTODO INSERCIÓN (con trazas) ---
function insertionSortTrace(original) {
  const a = clone(original);
  const steps = [];
  const start = now();

  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i - 1;
    steps.push({ action: `iniciar inserción de key=${key} en índice ${i}`, array: clone(a) });

    while (j >= 0 && a[j] > key) {
      steps.push({ action: `desplazar a[${j}] (${a[j]}) -> posición ${j+1}`, array: clone(a) });
      a[j + 1] = a[j];
      j--;
      steps.push({ action: `array después del desplazamiento`, array: clone(a) });
    }
    a[j + 1] = key;
    steps.push({ action: `insertar key=${key} en posición ${j+1}`, array: clone(a) });
  }

  const time = now() - start;
  return { sorted: a, steps, time };
}

// --- COMPARACIÓN DE TIEMPOS (promedios en ns) ---
function runComparison(sampleArray, repeats = 50) {
  const algos = {
    Bubble: (arr) => bubbleSortTrace(arr).time,
    Selection: (arr) => selectionSortTrace(arr).time,
    Insertion: (arr) => insertionSortTrace(arr).time
  };

  const results = {};
  for (const name of Object.keys(algos)) results[name] = [];

  for (let r = 0; r < repeats; r++) {
    const arr = sampleArray.slice(); // mismo input en cada repetición
    results.Bubble.push(algos.Bubble(arr));
    results.Selection.push(algos.Selection(arr));
    results.Insertion.push(algos.Insertion(arr));
  }

  const summary = {};
  for (const name of Object.keys(results)) {
    const arr = results[name];
    const sum = arr.reduce((s, v) => s + v, 0);
    const avg = Math.round(sum / arr.length);
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    summary[name] = { avg, min, max, runs: arr.length };
  }

  return summary;
}

module.exports = {
  bubbleSortTrace,
  selectionSortTrace,
  insertionSortTrace,
  runComparison
};
