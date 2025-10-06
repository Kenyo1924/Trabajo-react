import React, { useState } from 'react';
import Hijo1 from './Hijo1.jsx';
import Hijo2 from './Hijo2.jsx';

export default function Padre() {
  const [datos, setDatos] = useState({ nombre: '', apellido: '' });

  const actualizarDesdeHijo1 = (parcial) => {
    setDatos((prev) => ({ ...prev, ...parcial }));
  };

  return (
    <div className="wrap">
      <h1>Comunicación entre Hermanos</h1>
      <div className="grid">
        <Hijo1 onChangeDatos={actualizarDesdeHijo1} />
        <Hijo2 nombre={datos.nombre} apellido={datos.apellido} />
      </div>
    </div>
  );
}

