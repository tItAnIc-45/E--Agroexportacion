import { config } from '../config.js';

/** Devuelve 'ok', 'demo' o 'fallo'. */
export async function enviar(datos) {
  if (!config.formEndpoint) return 'demo';
  try {
    const r = await fetch(config.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(datos),
      signal: AbortSignal.timeout(15000),
    });
    return r.ok ? 'ok' : 'fallo';
  } catch {
    return 'fallo';
  }
}

export const correoValido = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
