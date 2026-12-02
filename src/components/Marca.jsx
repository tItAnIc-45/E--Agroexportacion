import { config } from '../config.js';

export default function Marca() {
  return (
    <>
      <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
        <rect width="32" height="32" rx="6" className="marca__fondo" />
        <path d="M8 22c0-8 6-12 16-12 0 10-6 15-12 14l-3 3z" className="marca__hoja" />
      </svg>
      <span translate="no">{config.marca}</span>
    </>
  );
}
