// index.js
const {
  bubbleSortTrace,
  selectionSortTrace,
  insertionSortTrace,
  runComparison
} = require("./sorting-trace");

const sample = [5, 3, 8, 4, 2]; // usa este array en la exposición
console.log("Array de ejemplo:", sample);

// 1) Mostrar traza paso a paso de cada algoritmo (útil para diapositivas)
function printTrace(name, traceObj, maxSteps = 999) {
  console.log("\n=== TRACE:", name, " (time ns):", traceObj.time, "===\n");
  const steps = traceObj.steps.slice(0, maxSteps);
  steps.forEach((s, idx) => {
    console.log(`${idx + 1}. ${s.action} -> [ ${s.array.join(", ")} ]`);
  });
  if (traceObj.steps.length > maxSteps) {
    console.log(`... (omitiendo ${traceObj.steps.length - maxSteps} pasos)`);
  }
  console.log("Resultado final:", traceObj.sorted);
}

const bubble = bubbleSortTrace(sample);
const selection = selectionSortTrace(sample);
const insertion = insertionSortTrace(sample);

printTrace("Bubble Sort", bubble);
printTrace("Selection Sort", selection);
printTrace("Insertion Sort", insertion);

// 2) Comparación de tiempos promedio (ns)
console.log("\n=== COMPARACIÓN DE TIEMPOS (promedio de 100 ejecuciones) ===");
const comp = runComparison(sample, 100);
console.table(comp);
