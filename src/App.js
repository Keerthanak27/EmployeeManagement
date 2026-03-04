import React, { useState } from "react";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";

function App() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Keerthana", position: "Developer" },
    { id: 2, name: "Rahul", position: "Designer" },
  ]);

  const addEmployee = (employee) => {
    const newEmployee = {
      id: employees.length + 1,
      ...employee,
    };
    setEmployees([...employees, newEmployee]);
  };

  const deleteEmployee = (id) => {
    const updatedEmployees = employees.filter(emp => emp.id !== id);
    setEmployees(updatedEmployees);
  };

  return (
  <div className="container">
    <h1>Employee Management System</h1>

    <EmployeeForm addEmployee={addEmployee} />

    <EmployeeList
      employees={employees}
      deleteEmployee={deleteEmployee}
    />
  </div>
);
}

export default App;