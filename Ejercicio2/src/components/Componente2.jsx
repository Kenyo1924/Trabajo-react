import React from 'react';
import Componente3 from './Componente3.jsx';

export default function Componente2({ persona }) {
  return (
    <div className="c2">
      <header className="title">Componente2</header>
      <Componente3 persona={persona} />
    </div>
  );
}

