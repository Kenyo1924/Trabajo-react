import React from 'react';
import StudentsTable from './components/StudentsTable.jsx';

export default function App() {
  const estudiantes = [
    { id: 1, name: 'Jose Lazo', city: 'Huancayo' },
    { id: 2, name: 'Ana Trelles', city: 'Lima' },
    { id: 3, name: 'Pedro Gonzales', city: 'Arequipa' },
    { id: 4, name: 'Rosa Soto', city: 'Trujillo' },
  ];

  return (
    <div className="page">
      <h1>Lista de Estudiantes</h1>
      <StudentsTable data={estudiantes} />
    </div>
  );
}

