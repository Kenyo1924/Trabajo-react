import React from 'react';
import StudentRow from './StudentRow.jsx';

export default function StudentsTable({ data }) {
  const ver = (alumno) => {
    alert(`${alumno.id} - ${alumno.name} (${alumno.city})`);
  };

  return (
    <div className="table-wrap">
      <table className="tabla">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>City</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((al) => (
            <StudentRow key={al.id} alumno={al} onView={() => ver(al)} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

