import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("/api/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>MERN Student Management</h1>

      <h2>Students List</h2>

      {students.map((student) => (
        <div key={student._id}>
          <p>
            {student.name} - {student.email}
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;
