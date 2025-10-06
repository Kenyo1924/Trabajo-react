import React from 'react';

export default function StudentRow({ alumno, onView }) {
  return (
    <tr>
      <td>{alumno.id}</td>
      <td>{alumno.name}</td>
      <td>{alumno.city}</td>
      <td>
        <button className="btn" onClick={onView}>Ver</button>
      </td>
    </tr>
  );
}

