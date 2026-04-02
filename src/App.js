import React, { useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => {
    setRefreshKey(old => old + 1);
  };

  return (
    <div className="container">
      <h2>🎓 Student Management System</h2>
      <AddStudent refresh={refresh} />
      <StudentList refreshKey={refreshKey} />
    </div>
  );
}

export default App;