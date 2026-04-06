function suma(a, b) {
  return a + b;
}

function resta(a, b) {
  return a - b;
}

function multiplicacion(a, b) {
  return a * b;
}

function division(a, b) {
  return a / b;
}
console.log("ejercicio3");
console.log("Suma 4 + 5 =", suma(4, 5));
console.log("Resta 3 - 6 =", resta(3, 6));
console.log("Multiplicación 2 * 7 =", multiplicacion(2, 7));
console.log("División 20 / 4 =", division(20, 4));

// Export para que server.js pueda leer los resultados
export const resultados = [
  { label: 'Suma 4 + 5',           valor: suma(4, 5)           },
  { label: 'Resta 3 - 6',          valor: resta(3, 6)          },
  { label: 'Multiplicación 2 * 7', valor: multiplicacion(2, 7) },
  { label: 'División 20 / 4',      valor: division(20, 4)      },
];
