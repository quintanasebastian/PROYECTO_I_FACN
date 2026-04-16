"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcularSenoTaylor = calcularSenoTaylor;
exports.generarPuntos = generarPuntos;
/**
 * Calcula sin(x) usando Serie de Taylor
 * sin(x) = x - x³/3! + x⁵/5! - x⁷/7! + ...
 * @param x Ángulo en radianes
 * @param n Número de términos
 */
function calcularSenoTaylor(x, n) {
    let resultado = 0;
    for (let i = 0; i < n; i++) {
        let numerador = Math.pow(-1, i) * Math.pow(x, 2 * i + 1);
        let factorial = 1;
        for (let j = 1; j <= 2 * i + 1; j++) {
            factorial *= j;
        }
        resultado += numerador / factorial;
    }
    return resultado;
}
/**
 * Genera puntos para la gráfica
 */
function generarPuntos(inicio, fin, paso, n) {
    const x = [];
    const senoTaylor = [];
    const senoExacto = [];
    for (let valor = inicio; valor <= fin; valor += paso) {
        x.push(valor);
        senoTaylor.push(calcularSenoTaylor(valor, n));
        senoExacto.push(Math.sin(valor));
    }
    return { x, senoTaylor, senoExacto };
}
