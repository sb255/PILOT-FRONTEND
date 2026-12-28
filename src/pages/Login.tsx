import { useState } from 'react'
import type { FormEvent } from 'react'

import {
    Eye,
    EyeOff,
    User,
    Lock,
    ArrowRight,
} from 'lucide-react'

import {
    useNavigate,
    useLocation,
    Link,
} from 'react-router-dom'

import { loginUser } from '../services/authService'


function Login() {

    const navigate = useNavigate()
    const location = useLocation()

    const [showPassword, setShowPassword] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    const notice = location.state?.message


    // LOGIN HANDLER

    const handleLogin = async (
        e: FormEvent<HTMLFormElement>
    ) => {

        e.preventDefault()

        if (loading) return

        setLoading(true)
        setMessage('')

        try {

            await loginUser(email, password)

            setPassword('')

            navigate('/dashboard', {
                replace: true,
            })

        } catch (error) {

            setMessage(
                error instanceof Error
                    ? error.message
                    : 'Login failed'
            )

        } finally {

            setLoading(false)
        }
    }


    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">

            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

                {/* LOGO */}

                <div className="mb-8 text-center">

                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-2xl font-bold text-white">
                        B
                    </div>

                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome to the brand website
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Login to continue to your account
                    </p>

                </div>


                {/* SESSION NOTICE */}

                {notice && (

                    <div className="mb-5 rounded-xl bg-amber-50 p-3 text-center text-sm text-amber-700">

                        {notice}

                    </div>

                )}


                {/* LOGIN TAB */}

                <div className="mb-6 rounded-xl bg-gray-100 p-1">

                    <div className="rounded-lg bg-white py-3 text-center text-sm font-semibold text-indigo-600 shadow">

                        Password Login

                    </div>

                </div>


                {/* LOGIN FORM */}

                <form
                    onSubmit={handleLogin}
                    className="space-y-5"
                >

                    {/* EMAIL */}

                    <div>

                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Email
                        </label>

                        <div className="relative">

                            <User
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                autoComplete="username"
                                required
                                className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />

                        </div>

                    </div>


                    {/* PASSWORD */}

                    <div>

                        <label
                            htmlFor="password"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Password
                        </label>

                        <div className="relative">

                            <Lock
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                id="password"
                                type={
                                    showPassword
                                        ? 'text'
                                        : 'password'
                                }
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                autoComplete="current-password"
                                required
                                className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-12 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />

                            <button
                                type="button"
                                aria-label={
                                    showPassword
                                        ? 'Hide password'
                                        : 'Show password'
                                }
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                            >

                                {showPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />
                                }

                            </button>

                        </div>

                    </div>

                   
                    {/* FORGOT PASSWORD LINK */}

		    <div className="text-right">

    			<Link
       				 to="/forgot-password"
      				  className="text-sm font-semibold text-indigo-600 hover:underline"
   			 >

       				 Forgot Password?

    			</Link>

		    </div>



                    {/* LOGIN BUTTON */}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                    >

                        {loading
                            ? 'Logging in...'
                            : 'Login'
                        }

                        <ArrowRight size={18} />

                    </button>


                    {/* ERROR MESSAGE */}

                    {message && (

                        <div
                            role="alert"
                            className="rounded-xl bg-red-50 p-3 text-center text-sm text-red-700"
                        >

                            {message}

                        </div>

                    )}

		{/* SIGN UP LINK */}

			    <p className="mt-8 text-center text-sm text-gray-500">

   				 Don't have an account?{' '}

   			 <Link
       					 to="/register"
        			className="font-semibold text-indigo-600 hover:underline"
   			 >

      			  Sign Up

    			</Link>

			</p>


                </form>

            </div>

        </div>
    )
}

export default Login
