# Employee Management (React JS)

A simple Employee Management app with full CRUD (Create, Read, Update, Delete).
Built with plain React JS + Vite. External CSS file per component. Blue & white theme.

## Features

- Add Employee form (first name, last name, job title, job description, job role)
- Table showing all employees
- Edit any employee (loads the row back into the form)
- Delete any employee from the table

## Folder structure

```
src/
├── components/        # All React components
│   ├── Navbar.jsx
│   ├── EmployeeManager.jsx   (holds state + CRUD logic)
│   ├── EmployeeForm.jsx      (add / edit form)
│   ├── EmployeeTable.jsx     (table)
│   └── EmployeeRow.jsx       (single reusable row)
├── styles/            # One CSS file per component
│   ├── Navbar.css
│   ├── EmployeeManager.css
│   ├── EmployeeForm.css
│   ├── EmployeeTable.css
│   └── EmployeeRow.css
├── routes/
│   └── route.jsx      # createBrowserRouter()
├── App.jsx            # Layout (navbar + page)
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## Run it

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
```
