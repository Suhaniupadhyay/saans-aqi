import { useState } from 'react'
import smokeBg from '../assets/login-smoke.png'
import googleLogo from '../assets/google-logo.png'


export default function Login() {
  const [isSignup, setIsSignup] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    alert(isSignup ? 'Signup (demo)' : 'Login (demo)')
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">

      {/* Rotating smoky background */}
      <div
        className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] rotating-bg"
        style={{
          backgroundImage: `url(${smokeBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Auth Card */}
      <div
        className="relative z-10 w-full max-w-md p-8
        bg-slate-800/40 backdrop-blur-xl
        rounded-2xl border border-white/10
        shadow-2xl animate-[fadeIn_0.8s_ease-out]"
      >
        <h2 className="text-3xl font-bold text-center text-white mb-2">
          {isSignup ? 'Create Account' : 'Welcome Back'}
        </h2>

        <p className="text-center text-slate-300 text-sm mb-6">
          {isSignup
            ? 'Sign up to start using SAANS.AQI'
            : 'Login to continue to SAANS.AQI'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Name (only for signup) */}
          {isSignup && (
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-lg
              bg-white/10 backdrop-blur
              text-white placeholder-slate-300
              outline-none border border-white/20"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg
            bg-white/10 backdrop-blur
            text-white placeholder-slate-300
            outline-none border border-white/20"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg
            bg-white/10 backdrop-blur
            text-white placeholder-slate-300
            outline-none border border-white/20"
            required
          />

          <button
            type="submit"
            className="w-full py-3 rounded-lg font-semibold
            bg-blue-500/80 hover:bg-blue-400/80
            backdrop-blur shadow-lg
            active:scale-95 transition-all duration-200 text-white"
          >
            {isSignup ? 'Sign Up' : 'Login'}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-center text-sm text-slate-400 mt-5">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}
          <button
            className="ml-1 text-blue-400 hover:underline"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? 'Login' : 'Sign up'}
          </button>
          {/* Divider */}
<div className="flex items-center gap-3 my-5">
  <div className="flex-1 h-px bg-white/20" />
  <span className="text-xs text-slate-300">OR</span>
  <div className="flex-1 h-px bg-white/20" />
</div>

{/* Google Sign In */}
<button
  type="button"
  onClick={() => alert('Google Sign-In (Demo only)')}
  className="w-full py-3 rounded-lg font-semibold
  bg-white text-black hover:bg-gray-100
  shadow-lg transition active:scale-95
  flex items-center justify-center gap-3"
>
  <img
    src={googleLogo}
    alt="Google"
    className="w-5 h-5"
  />
  Continue with Google
</button>


        </p>
      </div>
    </div>
  )
}



