
import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import Search from "./components/Search";
import Footer from "./components/Footer";

function App() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [editEmployee, setEditEmployee] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("employees")) || [];
    setEmployees(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  const addEmployee = (employee) => {
    if (editEmployee) {
      setEmployees(employees.map(e => e.id === employee.id ? employee : e));
      setEditEmployee(null);
    } else {
      setEmployees([...employees, employee]);
    }
  };

  const deleteEmployee = (id) => {
    if (window.confirm("Delete this employee?")) {
      setEmployees(employees.filter(e => e.id !== id));
    }
  };

  const filtered = employees.filter(e =>
    e.id.toLowerCase().includes(search.toLowerCase()) ||
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <Header />
      <h3>Total Employees: {employees.length}</h3>
      <Search search={search} setSearch={setSearch} />
      <EmployeeForm addEmployee={addEmployee} editEmployee={editEmployee} />
      <EmployeeTable
        employees={filtered}
        onEdit={setEditEmployee}
        onDelete={deleteEmployee}
      />
      <Footer />
    </div>
  );
}

export default App;
