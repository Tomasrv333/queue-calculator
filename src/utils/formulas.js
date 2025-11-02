export function mm1(lambda, mu) {
  const rho = lambda / mu;
  if (rho >= 1) return { error: "El sistema es inestable (ρ ≥ 1)" };

  const L = rho / (1 - rho);
  const Lq = Math.pow(rho, 2) / (1 - rho);
  const W = L / lambda;
  const Wq = Lq / lambda;

  return { rho, L, Lq, W, Wq };
}

export function mms(lambda, mu, s) {
  const a = lambda / mu;
  const rho = a / s;
  if (rho >= 1) return { error: "El sistema es inestable (ρ ≥ 1)" };

  let sum = 0;
  for (let n = 0; n < s; n++) sum += Math.pow(a, n) / factorial(n);
  const last = Math.pow(a, s) / (factorial(s) * (1 - rho));
  const P0 = 1 / (sum + last);
  const Pq = (Math.pow(a, s) / factorial(s)) * ((1 / (1 - rho)) * P0);
  const Lq = Pq * (rho / (1 - rho));
  const Wq = Lq / lambda;
  const W = Wq + 1 / mu;
  const L = lambda * W;

  return { rho, P0, Pq, L, Lq, W, Wq };
}

function factorial(n) {
  return n <= 1 ? 1 : n * factorial(n - 1);
}