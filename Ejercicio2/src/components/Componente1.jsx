import React from 'react';
import Componente2 from './Componente2.jsx';

export default function Componente1() {
  const persona = {
    nombre: 'Jaime',
    direccion: 'Jr. Junin 450',
    ciudad: 'Huancayo',
  };

  return (
    <div className="c1">
      <header className="title">Componente1</header>
      <Componente2 persona={persona} />
    </div>
  );
}

