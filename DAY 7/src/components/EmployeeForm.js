
import { useEffect, useState } from "react";

export default function EmployeeForm({ addEmployee, editEmployee }) {
  const [form, setForm] = useState({
    id:"", name:"", department:"", designation:"", salary:""
  });

  useEffect(() => {
    if(editEmployee) setForm(editEmployee);
  }, [editEmployee]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!form.id || !form.name || !form.department || !form.designation || !form.salary){
      alert("All fields required");
      return;
    }
    addEmployee(form);
    setForm({id:"",name:"",department:"",designation:"",salary:""});
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Employee ID" value={form.id}
        onChange={e=>setForm({...form,id:e.target.value})}/>
      <input placeholder="Employee Name" value={form.name}
        onChange={e=>setForm({...form,name:e.target.value})}/>
      <input placeholder="Department" value={form.department}
        onChange={e=>setForm({...form,department:e.target.value})}/>
      <input placeholder="Designation" value={form.designation}
        onChange={e=>setForm({...form,designation:e.target.value})}/>
      <input placeholder="Salary" value={form.salary}
        onChange={e=>setForm({...form,salary:e.target.value})}/>
      <button type="submit">{editEmployee ? "Update":"Add"} Employee</button>
    </form>
  );
}
