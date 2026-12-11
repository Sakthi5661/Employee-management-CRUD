import { useState } from "react";
import { X, UserPlus } from "lucide-react";

function EmployeeForm({ onSave, onCancel, employee }) {
  const [formData, setFormData] = useState({
    name: employee?.name || "",
    email: employee?.email || "",
    phone: employee?.phone || "",
    department: employee?.department || "IT",
    position: employee?.position || "",
    salary: employee?.salary || "",
    status: employee?.status || "Active",
    joinDate: employee?.joinDate || "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      ...formData,
      salary: Number(formData.salary),
    });
  };

  return (
    <div className="employee-modal-backdrop">
      <div className="employee-form-card">
        <div className="employee-form-heading">
          <div>
            <h2>{employee ? "Edit Employee" : "Register Employee"}</h2>
            <p>Enter the employee details below.</p>
          </div>

          <button
            type="button"
            className="employee-close-btn"
            onClick={onCancel}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="employee-form-grid">
            <div className="employee-field">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="employee-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="employee-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="employee-field">
              <label>Department</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
              >
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
              </select>
            </div>

            <div className="employee-field">
              <label>Job Position</label>
              <input
                type="text"
                name="position"
                placeholder="e.g. React Developer"
                value={formData.position}
                onChange={handleChange}
                required
              />
            </div>

            <div className="employee-field">
              <label>Monthly Salary (₹)</label>
              <input
                type="number"
                name="salary"
                placeholder="Enter salary"
                min="0"
                value={formData.salary}
                onChange={handleChange}
                required
              />
            </div>

            <div className="employee-field">
              <label>Joining Date</label>
              <input
                type="date"
                name="joinDate"
                value={formData.joinDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="employee-field">
              <label>Employment Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="employee-form-actions">
            <button
              type="button"
              className="employee-cancel-btn"
              onClick={onCancel}
            >
              Cancel
            </button>

            <button type="submit" className="employee-save-btn">
              <UserPlus size={17} />
              {employee ? "Update Employee" : "Save Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;