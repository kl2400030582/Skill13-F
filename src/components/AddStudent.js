import React, { useState } from "react";
import axios from "axios";

function AddStudent({ refresh }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:8080/students", {
        name: name,
        email: email,
        course: course
      });

      console.log("Added:", res.data);

      setName("");
      setEmail("");
      setCourse("");

      refresh(); // refresh list

    } catch (error) {
      console.error("Error:", error);
      alert("Failed to add student");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Course" />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddStudent;9