function App() {
  const students = [
    { id: 1, name: "Ali", marks: 85 },
    { id: 2, name: "Sara", marks: 92 },
    { id: 3, name: "Ahmed", marks: 68 },
    { id: 4, name: "Ayesha", marks: 75 },
  ];

  const passedStudents = students.filter((student) => student.marks >= 70);

  const topStudent = students.find((student) => student.marks > 90);

  const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);

  const sortedStudents = [...students].sort((a, b) => b.marks - a.marks);

  const names = [];
  students.forEach((student) => names.push(student.name));

  return (
    <div>
      <h1>Array Methods Example</h1>

      <h2>Passed Students (filter)</h2>
      <ul>
        {passedStudents.map((student) => (
          <li key={student.id}>
            {student.name} - {student.marks}
          </li>
        ))}
      </ul>

      <h2>Top Student (find)</h2>
      <p>
        {topStudent.name} - {topStudent.marks}
      </p>

      <h2>Total Marks (reduce)</h2>
      <p>{totalMarks}</p>

      <h2>Sorted Students (sort)</h2>
      <ul>
        {sortedStudents.map((student) => (
          <li key={student.id}>
            {student.name} - {student.marks}
          </li>
        ))}
      </ul>

      <h2>Names (forEach)</h2>
      <p>{names.join(", ")}</p>
    </div>
  );
}

export default App;
