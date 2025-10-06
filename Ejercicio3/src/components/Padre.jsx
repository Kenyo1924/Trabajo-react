import React, { useState } from 'react';
import Hijo from './Hijo.jsx';

export default function Padre() {
  const [datoDesdeHijo, setDatoDesdeHijo] = useState('');

  const manejarDato = (valor) => {
    setDatoDesdeHijo(valor);
  };

  return (
    <div className="padre">
      <h1>Componente Padre</h1>
      <p className="sub">El hijo envía un dato y el padre lo muestra:</p>

      <Hijo onEnviar={manejarDato} />

      <div className="panel">
        <span className="label">Dato recibido:</span>
        <span className="value">{datoDesdeHijo || '—'}</span>
      </div>
    </div>
  );
}

