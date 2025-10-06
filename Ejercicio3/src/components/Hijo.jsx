import React, { useState } from 'react';

export default function Hijo({ onEnviar }) {
  const [texto, setTexto] = useState('Hola desde el Hijo');

  const enviar = () => {
    if (typeof onEnviar === 'function') onEnviar(texto.trim());
  };

  return (
    <div className="hijo">
      <h2>Componente Hijo</h2>
      <div className="form">
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escribe un mensaje"
        />
        <button onClick={enviar}>Enviar al Padre</button>
      </div>
    </div>
  );
}

