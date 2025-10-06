import React from 'react';

export default function Hijo2({ nombre, apellido }) {
  return (
    <section className="hijo caja">
      <h2>Hermano 2</h2>
      <div className="card">
        <h3>Resultado</h3>
        <p>
          <strong>Nombre completo:</strong>{' '}
          {nombre || apellido ? `${nombre} ${apellido}`.trim() : '—'}
        </p>
      </div>
    </section>
  );
}

