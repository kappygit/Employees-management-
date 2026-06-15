import { useState, useEffect } from "react"
import "../styles/EmployeeForm.css"

// Blank values for a fresh "Add Employee" form.
const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  jobTitle: "",
  jobDescription: "",
  jobRole: "",
}

// One form used for BOTH adding and editing.
// - When `editingEmployee` is null  -> it is an "Add" form.
// - When `editingEmployee` has data -> it is pre-filled for editing.
function EmployeeForm({ onSave, editingEmployee }) {
  const [formData, setFormData] = useState(EMPTY_FORM)

  // Keep the form in sync with whatever the parent asks us to edit.
  useEffect(() => {
    if (editingEmployee) {
      setFormData(editingEmployee)
    } else {
      setFormData(EMPTY_FORM)
    }
  }, [editingEmployee])

  // Update the matching field as the user types.
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Send the data up to the parent, then reset the form.
  const handleSubmit = (e) => {
    e.preventDefault()

    // Basic check so we do not save completely empty rows.
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      alert("Please enter at least the first and last name.")
      return
    }

    onSave(formData)
    setFormData(EMPTY_FORM)
  }

  const isEditing = Boolean(editingEmployee)

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <h2 className="form-heading">
        {isEditing ? "Edit Employee" : "Add Employee"}
      </h2>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="John"
          />
        </div>

        <div className="form-field">
          <label htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Doe"
          />
        </div>

        <div className="form-field">
          <label htmlFor="jobTitle">Job Title</label>
          <input
            id="jobTitle"
            name="jobTitle"
            type="text"
            value={formData.jobTitle}
            onChange={handleChange}
            placeholder="Software Engineer"
          />
        </div>

        <div className="form-field">
          <label htmlFor="jobRole">Job Role</label>
          <input
            id="jobRole"
            name="jobRole"
            type="text"
            value={formData.jobRole}
            onChange={handleChange}
            placeholder="Frontend Developer"
          />
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="jobDescription">Job Description</label>
          <textarea
            id="jobDescription"
            name="jobDescription"
            rows="3"
            value={formData.jobDescription}
            onChange={handleChange}
            placeholder="Short description of the role..."
          />
        </div>
      </div>

      <button type="submit" className="form-button">
        {isEditing ? "Update Employee" : "Add Employee"}
      </button>
    </form>
  )
}

export default EmployeeForm
