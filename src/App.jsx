import { useState } from 'react'
import Login from './components/Login'
import AdminDashboard from './components/AdminDashboard'
import DoctorDashboard from './components/DoctorDashboard'
import DonorDashboard from './components/DonorDashboard'
import RecipientDashboard from './components/RecipientDashboard'
import './index.css'

function App() {
  const [user, setUser] = useState(null)
  const [userType, setUserType] = useState('')

  const handleLogin = (userData, type) => {
    setUser(userData)
    setUserType(type)
  }

  const handleLogout = () => {
    setUser(null)
    setUserType('')
  }

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Blood Donation Management System</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>
      
      {userType === 'admin' && <AdminDashboard user={user} />}
      {userType === 'doctor' && <DoctorDashboard user={user} />}
      {userType === 'donor' && <DonorDashboard user={user} />}
      {userType === 'recipient' && <RecipientDashboard user={user} />}
    </div>
  )
}

export default App