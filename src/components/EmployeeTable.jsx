import EmployeeRow from "./EmployeeRow.jsx"
import "../styles/EmployeeTable.css"

// Shows all employees in a table. Each row is a reusable EmployeeRow.
function EmployeeTable({ employees, onEdit, onDelete }) {
  // Friendly message when the list is still empty.
  if (employees.length === 0) {
    return (
      <div className="table-empty">
        No employees added yet. Use the form above to add one.
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <table className="employee-table">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Job Title</th>
            <th>Job Description</th>
            <th>Job Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <EmployeeRow
              key={employee.id}
              employee={employee}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default EmployeeTable
