import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e:any) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axios.post('http://localhost:3333/login', { email, password })
      localStorage.setItem('token', res.data.token)
      navigate('/dashboard')
    } catch (err:any) {
      alert(err.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <h2 className="text-center text-4xl font-bold text-gray-900 mb-8">Welcome Back</h2>
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-xl space-y-6">
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-3 border rounded-lg" />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-3 border rounded-lg" />
          <button type="submit" disabled={loading} className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold">
            {loading ? 'Logging in...' : 'Login'}
          </button>
          <div className="text-center space-y-2 text-sm">
            <Link to="/forgot-password" className="block text-blue-600 hover:underline">Forgot Password?</Link>
            <p>New here? <Link to="/signup" className="text-blue-600 font-medium">Create account</Link></p>
          </div>
        </form>
      </div>
    </div>
  )
}