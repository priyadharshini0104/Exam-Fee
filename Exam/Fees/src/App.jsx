import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [rollno, setRollno] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [section, setSection] = useState("");
  const [totalFees, setTotalFees] = useState("");
  const [paidFees, setPaidFees] = useState("");
  const [paidDate, setPaidDate] = useState("");

  const nameRef = useRef();
  const rollRef = useRef();
  const deptRef = useRef();
  const yearRef = useRef();
  const sectionRef = useRef();
  const totalRef = useRef();
  const paidRef = useRef();
  const dateRef = useRef();

  const remainingFees = Number(totalFees || 0) - Number(paidFees || 0);

  const fetchStudents = async () => {
    try {
      const response = await fetch("http://localhost:8081/students");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const isFormValid =
    name &&
    rollno &&
    department &&
    year &&
    section &&
    totalFees &&
    paidFees &&
    paidDate;

  const moveNext = (value, message, nextRef) => {
    if (!value) {
      alert(message);
      return;
    }

    nextRef.current.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const studentData = {
      name,
      rollNumber: rollno,
      department,
      year,
      section,
      totalFees: Number(totalFees),
      paidFees: Number(paidFees),
      remainingFees,
      paidDate
    };

    try {
      const response = await fetch("http://localhost:8081/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(studentData)
      });

      if (response.ok) {

        alert("Student Fees Added Successfully");

        setName("");
        setRollno("");
        setDepartment("");
        setYear("");
        setSection("");
        setTotalFees("");
        setPaidFees("");
        setPaidDate("");

        fetchStudents();

        nameRef.current.focus();

      } else {
        alert("Failed to Save Data");
      }

    } catch (error) {
      console.log(error);
      alert("Backend Connection Error");
    }
  };

  return (
    <div className="container">

      <h1>Exam Fees Management System</h1>

      <form onSubmit={handleSubmit}>

        <label>Name</label>
        <input
          ref={nameRef}
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              moveNext(name, "Please Enter Name", rollRef);
            }
          }}
        />

        <label>Roll Number</label>
        <input
          ref={rollRef}
          type="text"
          placeholder="Enter Roll Number"
          value={rollno}
          onChange={(e) => setRollno(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              moveNext(rollno, "Please Enter Roll Number", deptRef);
            }
          }}
        />

        <label>Department</label>
        <input
          ref={deptRef}
          type="text"
          placeholder="Enter Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              moveNext(department, "Please Enter Department", yearRef);
            }
          }}
        />

        <label>Year</label>
        <input
          ref={yearRef}
          type="text"
          placeholder="Enter Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              moveNext(year, "Please Enter Year", sectionRef);
            }
          }}
        />

        <label>Section</label>
        <input
          ref={sectionRef}
          type="text"
          placeholder="Enter Section"
          value={section}
          onChange={(e) => setSection(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              moveNext(section, "Please Enter Section", totalRef);
            }
          }}
        />

        <label>Total Fees</label>
        <input
          ref={totalRef}
          type="number"
          placeholder="Enter Total Fees"
          value={totalFees}
          onChange={(e) => setTotalFees(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              moveNext(totalFees, "Please Enter Total Fees", paidRef);
            }
          }}
        />

        <label>Paid Fees</label>
        <input
          ref={paidRef}
          type="number"
          placeholder="Enter Paid Fees"
          value={paidFees}
          onChange={(e) => setPaidFees(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              moveNext(paidFees, "Please Enter Paid Fees", dateRef);
            }
          }}
        />

        <label>Paid Date</label>
        <input
          ref={dateRef}
          type="date"
          value={paidDate}
          onChange={(e) => setPaidDate(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();

              if (!paidDate) {
                alert("Please Select Paid Date");
                return;
              }

              if (isFormValid) {
                document.getElementById("submitBtn").click();
              }
            }
          }}
        />

        <label>Remaining Fees</label>
        <input
          type="number"
          value={remainingFees}
          readOnly
        />

        <button
          id="submitBtn"
          type="submit"
          disabled={!isFormValid}
          style={{
            backgroundColor: isFormValid ? "green" : "gray",
            color: "white",
            cursor: isFormValid ? "pointer" : "not-allowed",
            padding: "10px",
            marginTop: "10px"
          }}
        >
          Submit
        </button>

      </form>

      <br />

      <h2>Student Records</h2>

      <table border="1" cellPadding="10" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Roll No</th>
            <th>Department</th>
            <th>Year</th>
            <th>Section</th>
            <th>Total Fees</th>
            <th>Paid Fees</th>
            <th>Remaining Fees</th>
            <th>Paid Date</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.rollNumber}</td>
              <td>{student.department}</td>
              <td>{student.year}</td>
              <td>{student.section}</td>
              <td>{student.totalFees}</td>
              <td>{student.paidFees}</td>
              <td>{student.remainingFees}</td>
              <td>{student.paidDate}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;