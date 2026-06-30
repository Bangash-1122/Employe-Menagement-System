import { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

function App() {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setloggedInUserData] = useState(null)
  const authData = useContext(AuthContext)

  useEffect(() => {
    if (authData) {
      const loggedInUser = localStorage.getItem("loggedInUser")
      if (loggedInUser) {
        setUser(loggedInUser.role)
      }
    }
  }, [authData])

  const handleLogin = (email, password) => {
    if (email === 'admin@me.com' && password === 'admin123') {
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
    } else if (authData){
      const employee = authData.employees.find((e) => e.email === email && e.password === password)
        if(employee){
          setUser('employee')
          setloggedInUserData(employee)
          localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee' }))
        }
      }
    else {
    alert('Invalid credentials')
  }
}

return (
  <div>
    {!user ? <Login handleLogin={handleLogin} /> : null}
    {user === 'admin' ? <AdminDashboard /> : (user === 'employee' ? <EmployeeDashboard data={loggedInUserData} /> : null)}
  </div>
)
}

export default App
