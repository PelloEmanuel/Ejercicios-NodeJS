import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { exec } from 'node:child_process';

// ── Importamos los ejercicios para obtener sus resultados reales ──
import { Hola, Fin } from './ejercicio1.js';
import { Suma, Resta, Multiplicacion, Division } from './ejercicio2.js';
import { resultados as res3 } from './ejercicio3.js';
import { resultados as res4 } from './ejercicio4.js';

// ── Armamos el objeto con todos los resultados ──
const resultados = {
  ejercicio1: [
    { label: 'ejercicio1', valor: 'ejercicio1' },
    { label: 'Hola',       valor: Hola },
    { label: 'Fin',        valor: Fin  },
  ],
  ejercicio2: [
    { label: 'ejercicio2',           valor: 'ejercicio2' },
    { label: 'Suma 4 + 5',           valor: Suma          },
    { label: 'Resta 3 - 6',          valor: Resta         },
    { label: 'Multiplicación 2 * 7', valor: Multiplicacion },
    { label: 'División 20 / 4',      valor: Division      },
  ],
  ejercicio3: [
    { label: 'ejercicio3', valor: 'ejercicio3' },
    ...res3,
  ],
  ejercicio4: [
    { label: 'ejercicio4', valor: 'ejercicio4' },
    ...res4,
  ],
};

// ── Tipos MIME básicos ──
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'text/javascript; charset=utf-8',
  '.json': 'application/json',
};

// ── Servidor HTTP ──
const server = createServer(async (req, res) => {

  // API: devuelve los resultados como JSON
  if (req.url === '/api/resultados') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(resultados));
    return;
  }

  // Archivos estáticos
  const url      = req.url === '/' ? '/ejercicio5.html' : req.url;
  const ext      = extname(url);
  const filepath = '.' + url;

  try {
    const contenido = await readFile(filepath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'text/plain' });
    res.end(contenido);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 - Archivo no encontrado');
  }
});

// ── Arrancamos en el puerto 3000 y abrimos el browser ──
server.listen(3000, '127.0.0.1', () => {
  console.log('Servidor corriendo en http://127.0.0.1:3000');

  const url = 'http://127.0.0.1:3000';
  const cmd =
    process.platform === 'win32'  ? `start ${url}`     :
    process.platform === 'darwin' ? `open ${url}`      :
                                    `xdg-open ${url}`;
  exec(cmd);
});
