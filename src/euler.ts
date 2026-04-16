/**
 * Método de Euler para resolver el péndulo simple
 * d²θ/dt² + (g/L)·sin(θ) = 0
 * 
 * Sistema de ecuaciones de primer orden:
 * dθ/dt = ω
 * dω/dt = -(g/L)·sin(θ)
 */

export function eulerPendulo(params: {
  theta0: number;    // ángulo inicial
  omega0: number;    // velocidad angular inicial
  L: number;         // longitud del péndulo
  g: number;         // gravedad (9.81)
  h: number;         // tamaño del paso
  totalTime: number; // tiempo total
  calcularSeno: (x: number) => number; // función para sin(θ)
}) {
  const { theta0, omega0, L, g, h, totalTime, calcularSeno } = params;
  
  const tiempo: number[] = [];
  const theta: number[] = [];
  const omega: number[] = [];
  
  let t = 0;
  let th = theta0;
  let om = omega0;
  
  const numPasos = Math.floor(totalTime / h) + 1;
  
  for (let i = 0; i < numPasos; i++) {
    tiempo.push(t);
    theta.push(th);
    omega.push(om);
    
    // Método de Euler
    // dθ/dt = ω
    const dtheta_dt = om;
    
    // dω/dt = -(g/L)·sin(θ)
    const sinTheta = calcularSeno(th);
    const domega_dt = -(g / L) * sinTheta;
    
    // Actualizar valores
    th = th + h * dtheta_dt;
    om = om + h * domega_dt;
    t = t + h;
  }
  
  return { tiempo, theta, omega };
}
