import { LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <nav className="bg-white shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">MyApp</h1>
          <button onClick={handleLogout} className="flex items-center gap-2 px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto mt-20 px-6 text-center">
        <h2 className="text-5xl font-bold text-gray-800 mb-6">Welcome to Dashboard 🎉</h2>
        <p className="text-xl text-gray-600">You are successfully logged in!</p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1,2,3].map(i => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-20 h-20 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold">Feature {i}</h3>
              <p className="text-gray-600 mt-2">Coming soon...</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}