import { useState } from "react";
import { Plus, Search, Users } from "lucide-react";

import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";

const initialEmployees = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@company.com",
    phone: "9876543210",
    department: "IT",
    position: "React Developer",
    salary: 45000,
    status: "Active",
    joinDate: "2025-01-15",
  },
  {
    id: 2,
    name: "Priya Rao",
    email: "priya@company.com",
    phone: "9876543211",
    department: "HR",
    position: "HR Executive",
    salary: 35000,
    status: "Active",
    joinDate: "2025-03-10",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit@company.com",
    phone: "9876543212",
    department: "Finance",
    position: "Accountant",
    salary: 40000,
    status: "On Leave",
    joinDate: "2024-11-20",
  },
  {
    id: 4,
    name: "Sneha Patil",
    email: "sneha@company.com",
    phone: "9876543213",
    department: "Marketing",
    position: "Marketing Executive",
    salary: 38000,
    status: "Inactive",
    joinDate: "2025-06-05",
  },
];

function Employees() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // CREATE and UPDATE
  const handleSaveEmployee = (employeeData) => {
    if (editingEmployee) {
      setEmployees((previousEmployees) =>
        previousEmployees.map((employee) =>
          employee.id === editingEmployee.id
            ? { ...employee, ...employeeData }
            : employee
        )
      );
    } else {
      const newEmployee = {
        ...employeeData,
        id: Date.now(),
      };

      setEmployees((previousEmployees) => [
        ...previousEmployees,
        newEmployee,
      ]);
    }

    setShowForm(false);
    setEditingEmployee(null);
  };

  // EDIT
  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  // DELETE
  const handleDeleteEmployee = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {
      setEmployees((previousEmployees) =>
        previousEmployees.filter((employee) => employee.id !== id)
      );
    }
  };

  // SEARCH and FILTER
  const filteredEmployees = employees.filter((employee) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      employee.name.toLowerCase().includes(search) ||
      employee.email.toLowerCase().includes(search) ||
      employee.phone.includes(search) ||
      String(employee.id).includes(search);

    const matchesDepartment =
      departmentFilter === "All" ||
      employee.department === departmentFilter;

    const matchesStatus =
      statusFilter === "All" ||
      employee.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const openAddForm = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  return (
    <div className="employees-page">
      <div className="employees-page-header">
        <div>
          <h1>Employee Management</h1>
          <p>Manage your employees, details and employment status.</p>
        </div>

        <button className="add-employee-btn" onClick={openAddForm}>
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      <div className="employee-summary-card">
        <div className="employee-summary-icon">
          <Users size={24} />
        </div>

        <div>
          <p>Total Employees</p>
          <h2>{employees.length}</h2>
        </div>
      </div>

      <div className="employee-toolbar">
        <div className="employee-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name, email, phone or ID..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <select
          value={departmentFilter}
          onChange={(event) => setDepartmentFilter(event.target.value)}
        >
          <option value="All">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
        </select>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="On Leave">On Leave</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="employee-results-heading">
        <h2>Employee Directory</h2>
        <span>{filteredEmployees.length} employees found</span>
      </div>

      <EmployeeTable
        employees={filteredEmployees}
        onEdit={handleEditEmployee}
        onDelete={handleDeleteEmployee}
      />

      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          onSave={handleSaveEmployee}
          onCancel={() => {
            setShowForm(false);
            setEditingEmployee(null);
          }}
        />
      )}
    </div>
  );
}

export default Employees;