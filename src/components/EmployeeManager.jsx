import { useState } from "react"
import EmployeeForm from "./EmployeeForm.jsx"
import EmployeeTable from "./EmployeeTable.jsx"
import "../styles/EmployeeManager.css"

// This component owns the data (the list of employees) and all the
// CRUD logic. The form and table are kept "dumb" — they only show data
// and call back the handlers passed down from here.
function EmployeeManager() {
  // The full list of employees.
  const [employees, setEmployees] = useState([])

  // The employee currently loaded into the form for editing.
  // Stays null while we are adding a brand new employee.
  const [editingEmployee, setEditingEmployee] = useState(null)

  // CREATE or UPDATE, depending on whether the employee already has an id.
  const handleSave = (employee) => {
    if (employee.id) {
      // Update: swap out the matching employee in the list.
      setEmployees((prev) =>
        prev.map((emp) => (emp.id === employee.id ? employee : emp))
      )
    } else {
      // Create: attach a unique id and append to the list.
      const newEmployee = { ...employee, id: Date.now() }
      setEmployees((prev) => [...prev, newEmployee])
    }
    // Reset the form back to "Add" mode.
    setEditingEmployee(null)
  }

  // Load a row into the form so the user can change it.
  const handleEdit = (employee) => {
    setEditingEmployee(employee)
  }

  // Remove an employee from the list.
  const handleDelete = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
    // If we were editing the one we just deleted, clear the form.
    if (editingEmployee && editingEmployee.id === id) {
      setEditingEmployee(null)
    }
  }

  return (
    <div className="manager">
      <EmployeeForm onSave={handleSave} editingEmployee={editingEmployee} />
      <EmployeeTable
        employees={employees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default EmployeeManager
