import { useState } from "react";
import {
  Clock,
  Users,
  CalendarCheck,
  LogIn,
  LogOut
} from "lucide-react";

function Attendance() {
  const [employees] = useState([
    { id: 101, name: "Arun Kumar" },
    { id: 102, name: "Priya" },
    { id: 103, name: "Rahul" }
  ]);

  const [records, setRecords] = useState([]);

  const [selectedEmployee, setSelectedEmployee] =
    useState("101");

  const today = new Date().toLocaleDateString("en-CA");

  const getTime = () =>
    new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit"
    });

  const checkIn = () => {
    const employee = employees.find(
      (emp) => emp.id === Number(selectedEmployee)
    );

    if (records.some(
      (record) =>
        record.id === employee.id &&
        record.date === today
    )) {
      alert("Already checked in!");
      return;
    }

    setRecords([
      ...records,
      {
        ...employee,
        date: today,
        checkIn: getTime(),
        checkOut: "-",
        status: "Present"
      }
    ]);
  };

  const checkOut = (id) => {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === id && record.date === today
          ? { ...record, checkOut: getTime() }
          : record
      )
    );
  };

  const presentCount = records.filter(
    (record) => record.status === "Present"
  ).length;

  return (
    <div className="attendance-page">

      <div className="page-heading">
        <h1>Attendance Management</h1>
        <p>Manage employee check-in and check-out.</p>
      </div>

      <div className="attendance-stats">

        <div className="attendance-card">
          <Users size={24} />
          <h3>{employees.length}</h3>
          <p>Total Employees</p>
        </div>

        <div className="attendance-card">
          <CalendarCheck size={24} />
          <h3>{presentCount}</h3>
          <p>Present Today</p>
        </div>

        <div className="attendance-card">
          <Clock size={24} />
          <h3>{records.length - presentCount}</h3>
          <p>Not Checked In</p>
        </div>

      </div>

      <div className="attendance-table-card">

        <h2>Employee Attendance</h2>

        <div className="attendance-actions">

          <select
            value={selectedEmployee}
            onChange={(e) =>
              setSelectedEmployee(e.target.value)
            }
          >
            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.name}
              </option>
            ))}
          </select>

          <button onClick={checkIn}>
            <LogIn size={17} />
            Check In
          </button>

        </div>

        <div className="table-wrapper">
          <table className="attendance-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {records.map((record) => (
                <tr key={record.id}>
                  <td>{record.id}</td>
                  <td>{record.name}</td>
                  <td>{record.date}</td>
                  <td>{record.checkIn}</td>
                  <td>{record.checkOut}</td>
                  <td>
                    <button
                      onClick={() => checkOut(record.id)}
                      disabled={record.checkOut !== "-"}
                    >
                      <LogOut size={16} />
                      {record.checkOut === "-"
                        ? "Check Out"
                        : "Completed"}
                    </button>
                  </td>
                </tr>
              ))}

              {records.length === 0 && (
                <tr>
                  <td colSpan="6">
                    No attendance records yet.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}

export default Attendance;