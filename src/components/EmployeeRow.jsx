import "../styles/EmployeeRow.css"

// A single table row. Kept separate so it can be reused and so the
// table stays easy to read. The Edit/Delete buttons just call back
// up to the parent.
function EmployeeRow({ employee, onEdit, onDelete }) {
  return (
    <tr className="employee-row">
      <td>{employee.firstName}</td>
      <td>{employee.lastName}</td>
      <td>{employee.jobTitle}</td>
      <td>{employee.jobDescription}</td>
      <td>{employee.jobRole}</td>
      <td>
        <div className="row-actions">
          <button className="btn btn-edit" onClick={() => onEdit(employee)}>
            Edit
          </button>
          <button
            className="btn btn-delete"
            onClick={() => onDelete(employee.id)}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  )
}

export default EmployeeRow
