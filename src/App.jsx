import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'

// Layout shell: shows the navbar on every page, then renders
// whichever route is active inside <Outlet />.
function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="app-content">
        <Outlet />
      </main>
    </div>
  )
}
export default App
