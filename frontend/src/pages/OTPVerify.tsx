import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { Loader2, CheckCircle } from 'lucide-react'

export default function OTPVerify() {
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const email = location.state?.email

  const handleSubmit = async (e:any) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await axios.post('http://localhost:3333/verify-otp', { email, otp })
      localStorage.setItem('token', res.data.token)
      setSuccess(true)
      setTimeout(() => navigate('/dashboard'), 2000)
    } catch (err:any) {
      alert(err.response?.data?.error || 'Invalid OTP')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">Verify Email</h2>
          <p className="mt-2 text-gray-600">Enter the OTP sent to {email}</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl">
          <input
            type="text"
            maxLength={Number("6")}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full text-center text-3xl tracking-widest px-4 py-6 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none"
            placeholder="000000"
            required
          />

          {success && (
            <div className="mt-6 text-center text-green-600 flex items-center justify-center gap-2">
              <CheckCircle className="h-6 w-6" />
              <span className="font-semibold">Verified! Redirecting...</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="mt-6 w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold disabled:opacity-60"
          >
            {loading ? <Loader2 className="animate-spin h-5 w-5 mx-auto" /> : 'Verify OTP'}
          </button>
        </form>
      </div>
    </div>
  )
}