import { Pencil, Trash2 } from "lucide-react";

function EmployeeTable({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return (
      <div className="employee-empty">
        <h3>No employees found</h3>
        <p>Try changing your search or filters, or register a new employee.</p>
      </div>
    );
  }

  return (
    <div className="employee-table-wrapper">
      <table className="employee-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Department</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Joining Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>
                <div className="employee-person">
                  <div className="employee-avatar">
                    {employee.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <strong>{employee.name}</strong>
                    <small>{employee.email}</small>
                  </div>
                </div>
              </td>

              <td>{employee.department}</td>
              <td>{employee.position}</td>
              <td>
                ₹{employee.salary.toLocaleString("en-IN")}
              </td>
              <td>{employee.joinDate}</td>

              <td>
                <span
                  className={`employee-status ${employee.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {employee.status}
                </span>
              </td>

              <td>
                <div className="employee-action-buttons">
                  <button
                    className="employee-edit-btn"
                    onClick={() => onEdit(employee)}
                    title="Edit employee"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    className="employee-delete-btn"
                    onClick={() => onDelete(employee.id)}
                    title="Delete employee"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;