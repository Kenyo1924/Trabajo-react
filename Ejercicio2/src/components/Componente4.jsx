import React from 'react';

export default function Componente4({ persona }) {
  return (
    <div className="c4">
      <header className="title">Componente4</header>
      <div className="card">
        <h2>Datos del objeto</h2>
        <p><strong>Nombre:</strong> {persona.nombre}</p>
        <p><strong>Dirección:</strong> {persona.direccion}</p>
        <p><strong>Ciudad:</strong> {persona.ciudad}</p>
      </div>
    </div>
  );
}

