import { calcularSenoTaylor, generarPuntos } from './taylor';
import Chart from 'chart.js/auto';

let grafica: Chart | null = null;

function inicializar(): void {
  document.getElementById('btnCalcular')?.addEventListener('click', calcular);
}

function calcular(): void {
  const rango = parseFloat((document.getElementById('rango') as HTMLInputElement).value) || 6.28;
  const n = parseInt((document.getElementById('terminos') as HTMLInputElement).value) || 5;

  const datos = generarPuntos(-rango, rango, 0.1, n);

  mostrarTabla(datos);
  crearGrafica(datos, n);
}

function mostrarTabla(datos: any): void {
  const tbody = document.querySelector('#tabla tbody') as HTMLTableSectionElement;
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

function crearGrafica(datos: any, n: number): void {
  if (grafica) grafica.destroy();

  const canvas = document.getElementById('grafica') as HTMLCanvasElement;
  if (!canvas) return;

  grafica = new Chart(canvas, {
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

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', inicializar);
} else {
  inicializar();
}
