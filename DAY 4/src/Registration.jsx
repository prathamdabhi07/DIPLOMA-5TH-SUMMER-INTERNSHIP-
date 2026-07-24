import { useState } from "react";

export default function Registration() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Object.values(form).some((v) => !v)) {
      setError("All fields are required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError("Invalid email format.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    console.log("Registration Data:", form);
    alert("Registration Successful");
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Registration</h2>
      <input placeholder="Full Name" onChange={(e)=>setForm({...form,name:e.target.value})}/>
      <input placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})}/>
      <input placeholder="Mobile Number" onChange={(e)=>setForm({...form,mobile:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={(e)=>setForm({...form,password:e.target.value})}/>
      <input type="password" placeholder="Confirm Password" onChange={(e)=>setForm({...form,confirmPassword:e.target.value})}/>
      {error && <p className="error">{error}</p>}
      <button type="submit">Register</button>
    </form>
  );
}