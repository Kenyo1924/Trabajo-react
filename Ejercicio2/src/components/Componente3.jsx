import React from 'react';
import Componente4 from './Componente4.jsx';

export default function Componente3({ persona }) {
  return (
    <div className="c3">
      <header className="title">Componente3</header>
      <Componente4 persona={persona} />
    </div>
  );
}

