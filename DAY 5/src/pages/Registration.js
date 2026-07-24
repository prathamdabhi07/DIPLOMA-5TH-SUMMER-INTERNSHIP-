import { useState } from "react";

function Registration({
  students,
  setStudents,
}) {
  const [formData, setFormData] =
    useState({
      name: "",
      enrollment: "",
      branch: "",
      semester: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setStudents([
      ...students,
      formData,
    ]);

    alert(
      "Student Registered Successfully"
    );

    setFormData({
      name: "",
      enrollment: "",
      branch: "",
      semester: "",
    });
  };

  return (
    <div className="container">
      <h1>
        Student Registration
      </h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="enrollment"
          placeholder="Enrollment Number"
          value={formData.enrollment}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="branch"
          placeholder="Branch"
          value={formData.branch}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="semester"
          placeholder="Semester"
          value={formData.semester}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Register Student
        </button>
      </form>
    </div>
  );
}

export default Registration;