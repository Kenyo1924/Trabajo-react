import React, { useState, useEffect } from 'react';

export default function Hijo1({ onChangeDatos }) {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');

  useEffect(() => {
    if (typeof onChangeDatos === 'function') {
      onChangeDatos({ nombre, apellido });
    }
  }, [nombre, apellido, onChangeDatos]);

  return (
    <section className="hijo caja">
      <h2>Hermano 1</h2>
      <div className="form">
        <label>
          Nombre
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre" />
        </label>
        <label>
          Apellido
          <input value={apellido} onChange={(e) => setApellido(e.target.value)} placeholder="Apellido" />
        </label>
      </div>
      <p className="hint">Se envía al Padre y luego al Hermano 2.</p>
    </section>
  );
}

