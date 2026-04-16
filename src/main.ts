import { calcularSenoTaylor, generarPuntos } from './taylor';
import { eulerPendulo } from './euler';

declare const Chart: any; // Chart.js cargado desde CDN

let graficas: { [key: string]: any } = {};

function inicializar(): void {
  document.getElementById('btnCalcularTaylor')?.addEventListener('click', ejecutarTaylor);
  document.getElementById('btnCalcularPendulo')?.addEventListener('click', ejecutarPendulo);
}

function ejecutarTaylor(): void {
  const rango = parseFloat((document.getElementById('rango') as HTMLInputElement).value) || 6.28;
  const terminos = parseInt((document.getElementById('terminos') as HTMLInputElement).value) || 5;

  const datos = generarPuntos(-rango, rango, 0.1, terminos);
  mostrarTablaTaylor(datos);
  crearGraficaTaylor(datos, terminos);
}

function ejecutarPendulo(): void {
  const theta0 = parseFloat((document.getElementById('theta0') as HTMLInputElement).value) || 0.5;
  const omega0 = parseFloat((document.getElementById('omega0') as HTMLInputElement).value) || 0;
  const L = parseFloat((document.getElementById('L') as HTMLInputElement).value) || 1;
  const h = parseFloat((document.getElementById('h') as HTMLInputElement).value) || 0.01;
  const totalTime = parseFloat((document.getElementById('totalTime') as HTMLInputElement).value) || 10;
  const n = parseInt((document.getElementById('n') as HTMLInputElement).value) || 5;
  const g = 9.81;

  const resultado = eulerPendulo({
    theta0,
    omega0,
    L,
    g,
    h,
    totalTime,
    calcularSeno: (x) => calcularSenoTaylor(x, n)
  });

  mostrarTablaPendulo(resultado);
  crearGraficaPendulo(resultado);
}

function mostrarTablaTaylor(datos: any): void {
  const tbody = document.querySelector('#tablaTaylor tbody') as HTMLTableSectionElement;
  if (!tbody) return;

  tbody.innerHTML = '';
  const paso = Math.max(1, Math.floor(datos.x.length / 20));

  datos.x.forEach((val: number, i: number) => {
    if (i % paso !== 0 && i !== datos.x.length - 1) return;
    
    const error = Math.abs(datos.senoExacto[i] - datos.senoTaylor[i]);
    const fila = tbody.insertRow();
    fila.innerHTML = `
      <td>${val.toFixed(3)}</td>
      <td>${datos.senoTaylor[i].toFixed(8)}</td>
      <td>${datos.senoExacto[i].toFixed(8)}</td>
      <td>${error.toExponential(3)}</td>
    `;
  });
}

function crearGraficaTaylor(datos: any, n: number): void {
  if (graficas['taylor']) graficas['taylor'].destroy();

  const canvas = document.getElementById('graficaTaylor') as HTMLCanvasElement;
  if (!canvas) return;

  graficas['taylor'] = new Chart(canvas, {
    type: 'line',
    data: {
      labels: datos.x.map((v: number) => v.toFixed(2)),
      datasets: [
        {
          label: `sin(x) - Serie de Taylor (n=${n})`,
          data: datos.senoTaylor,
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 2,
          tension: 0.1,
          pointRadius: 0
        },
        {
          label: 'sin(x) - Valor Exacto',
          data: datos.senoExacto,
          borderColor: '#10b981',
          borderDash: [5, 5],
          borderWidth: 2,
          tension: 0.1,
          pointRadius: 0
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true },
        title: { display: true, text: 'Serie de Taylor: sin(x)' }
      }
    }
  });
}

function mostrarTablaPendulo(resultado: any): void {
  const tbody = document.querySelector('#tablaPendulo tbody') as HTMLTableSectionElement;
  if (!tbody) return;

  tbody.innerHTML = '';
  const paso = Math.max(1, Math.floor(resultado.tiempo.length / 20));

  resultado.tiempo.forEach((t: number, i: number) => {
    if (i % paso !== 0 && i !== resultado.tiempo.length - 1) return;
    
    const fila = tbody.insertRow();
    fila.innerHTML = `
      <td>${t.toFixed(3)}</td>
      <td>${resultado.theta[i].toFixed(6)}</td>
      <td>${resultado.omega[i].toFixed(6)}</td>
    `;
  });
}

function crearGraficaPendulo(resultado: any): void {
  if (graficas['theta']) graficas['theta'].destroy();
  const canvasTheta = document.getElementById('graficaTheta') as HTMLCanvasElement;
  if (canvasTheta) {
    graficas['theta'] = new Chart(canvasTheta, {
      type: 'line',
      data: {
        labels: resultado.tiempo.map((t: number) => t.toFixed(2)),
        datasets: [{ label: 'θ(t)', data: resultado.theta, borderColor: '#3b82f6', borderWidth: 2, tension: 0.1, pointRadius: 0, fill: false }]
      },
      options: { responsive: true, plugins: { legend: { display: true }, title: { display: true, text: 'Ángulo vs Tiempo' } } }
    });
  }

  if (graficas['omega']) graficas['omega'].destroy();
  const canvasOmega = document.getElementById('graficaOmega') as HTMLCanvasElement;
  if (canvasOmega) {
    graficas['omega'] = new Chart(canvasOmega, {
      type: 'line',
      data: {
        labels: resultado.tiempo.map((t: number) => t.toFixed(2)),
        datasets: [{ label: 'ω(t)', data: resultado.omega, borderColor: '#f59e0b', borderWidth: 2, tension: 0.1, pointRadius: 0, fill: false }]
      },
      options: { responsive: true, plugins: { legend: { display: true }, title: { display: true, text: 'Velocidad Angular vs Tiempo' } } }
    });
  }

  if (graficas['fase']) graficas['fase'].destroy();
  const canvasFase = document.getElementById('graficaFase') as HTMLCanvasElement;
  if (canvasFase) {
    graficas['fase'] = new Chart(canvasFase, {
      type: 'scatter',
      data: {
        datasets: [{ label: 'Espacio de Fase', data: resultado.theta.map((th: number, i: number) => ({ x: th, y: resultado.omega[i] })), borderColor: '#6366f1', backgroundColor: 'rgba(99, 102, 241, 0.6)', showLine: true, fill: false }]
      },
      options: { responsive: true, plugins: { legend: { display: true }, title: { display: true, text: 'Espacio de Fase' } }, scales: { x: { title: { display: true, text: 'θ (rad)' } }, y: { title: { display: true, text: 'ω (rad/s)' } } } }
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', inicializar);
} else {
  inicializar();
}
