"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const taylor_1 = require("./taylor");
const auto_1 = __importDefault(require("chart.js/auto"));
let grafica = null;
function inicializar() {
    document.getElementById('btnCalcular')?.addEventListener('click', calcular);
}
function calcular() {
    const rango = parseFloat(document.getElementById('rango').value) || 6.28;
    const n = parseInt(document.getElementById('terminos').value) || 5;
    const datos = (0, taylor_1.generarPuntos)(-rango, rango, 0.1, n);
    mostrarTabla(datos);
    crearGrafica(datos, n);
}
function mostrarTabla(datos) {
    const tbody = document.querySelector('#tabla tbody');
    if (!tbody)
        return;
    tbody.innerHTML = '';
    const paso = Math.max(1, Math.floor(datos.x.length / 20));
    datos.x.forEach((val, i) => {
        if (i % paso !== 0 && i !== datos.x.length - 1)
            return;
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
function crearGrafica(datos, n) {
    if (grafica)
        grafica.destroy();
    const canvas = document.getElementById('grafica');
    if (!canvas)
        return;
    grafica = new auto_1.default(canvas, {
        type: 'line',
        data: {
            labels: datos.x.map((v) => v.toFixed(2)),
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
}
else {
    inicializar();
}
