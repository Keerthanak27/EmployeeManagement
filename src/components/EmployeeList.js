import React from "react";

function EmployeeList({ employees, deleteEmployee }) {
  return (
    <div>
      <h2>Employee List</h2>

      {employees.map((emp) => (
        <div key={emp.id} className="employee-card">
          <span>{emp.name} - {emp.position}</span>
          <button onClick={() => deleteEmployee(emp.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default EmployeeList;