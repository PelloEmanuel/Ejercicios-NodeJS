import { suma, resta, multiplicacion, division } from './calculos.js';
console.log("ejercicio4");
console.log("Suma 5 + 3 =", suma(5, 3));
console.log("Resta 8 - 6 =", resta(8, 6));
console.log("Multiplicación 3 * 11 =", multiplicacion(3, 11));
console.log("División 30 / 5 =", division(30, 5));

// Export para que server.js pueda leer los resultados
export const resultados = [
  { label: 'Suma 5 + 3',           valor: suma(5, 3)           },
  { label: 'Resta 8 - 6',          valor: resta(8, 6)          },
  { label: 'Multiplicación 3 * 11', valor: multiplicacion(3, 11) },
  { label: 'División 30 / 5',      valor: division(30, 5)      },
];
