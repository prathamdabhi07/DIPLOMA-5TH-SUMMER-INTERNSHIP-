
export default function EmployeeTable({ employees, onEdit, onDelete }) {
  if(employees.length===0) return <p>No employee records available.</p>;

  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Department</th>
          <th>Designation</th><th>Salary</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map(emp=>(
          <tr key={emp.id}>
            <td>{emp.id}</td>
            <td>{emp.name}</td>
            <td>{emp.department}</td>
            <td>{emp.designation}</td>
            <td>{emp.salary}</td>
            <td>
              <button onClick={()=>onEdit(emp)}>Edit</button>
              <button onClick={()=>onDelete(emp.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
