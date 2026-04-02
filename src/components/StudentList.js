import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8080/students";

function StudentList({ refreshKey }) {
  const [students, setStudents] = useState([]);

  const fetchStudents = () => {
    axios.get(API_URL)
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchStudents();
  }, [refreshKey]);

  const deleteStudent = (id) => {
    axios.delete(`${API_URL}/${id}`)
      .then(() => fetchStudents());
  };

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Course</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {students.map(s => (
          <tr key={s.id}>
            <td>{s.name}</td>
            <td>{s.email}</td>
            <td>{s.course}</td>
            <td>
              <button onClick={() => deleteStudent(s.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentList;