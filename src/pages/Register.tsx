import { useState } from 'react'
import type { FormEvent } from 'react'

import { Link, useNavigate } from 'react-router-dom'

import {
    UserPlus,
    Eye,
    EyeOff,
    ArrowRight,
} from 'lucide-react'

import {
    registerUser
} from '../services/authService'


function Register() {

    const navigate = useNavigate()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')


    // REGISTER HANDLER

    const handleRegister = async (
        e: FormEvent<HTMLFormElement>
    ) => {

        e.preventDefault()

        if (loading) return

        setMessage('')

        if (password.length < 8) {

            setMessage(
                'Password must contain at least 8 characters'
            )

            return
        }

        if (new TextEncoder().encode(password).length > 72) {

            setMessage(
                'Password must not exceed 72 bytes'
            )

            return
        }

        if (password !== confirmPassword) {

            setMessage('Passwords do not match')
            return
        }

        setLoading(true)

        try {

            await registerUser(
                name.trim(),
                email,
                password
            )

            setPassword('')
            setConfirmPassword('')

            navigate('/login', {

                replace: true,

                state: {
                    message:
                        'Registration successful. Please login.',
                },

            })

        } catch (error) {

            setMessage(
                error instanceof Error
                    ? error.message
                    : 'Registration failed'
            )

        } finally {

            setLoading(false)
        }
    }


    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">

            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">


                {/* HEADER */}

                <div className="mb-8 text-center">

                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white">

                        <UserPlus size={28} />

                    </div>

                    <h1 className="text-3xl font-bold text-gray-900">

                        Create Account

                    </h1>

                    <p className="mt-2 text-sm text-gray-500">

                        Register your PILOT account

                    </p>

                </div>


                {/* REGISTRATION FORM */}

                <form
                    onSubmit={handleRegister}
                    className="space-y-5"
                >


                    {/* FULL NAME */}

                    <div>

                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >

                            Full Name

                        </label>

                        <input
                            id="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            autoComplete="name"
                            minLength={2}
                            maxLength={100}
                            required
                            disabled={loading}
                            className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />

                    </div>


                    {/* EMAIL */}

                    <div>

                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >

                            Email Address

                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            autoComplete="email"
                            maxLength={255}
                            required
                            disabled={loading}
                            className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />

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

                            <input
                                id="password"
                                type={
                                    showPassword
                                        ? 'text'
                                        : 'password'
                                }
                                placeholder="Create your password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                autoComplete="new-password"
                                minLength={8}
                                required
                                disabled={loading}
                                className="w-full rounded-xl border border-gray-200 py-3.5 pl-4 pr-12 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />

                            <button
                                type="button"
                                aria-label={
                                    showPassword
                                        ? 'Hide passwords'
                                        : 'Show passwords'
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

                        <p className="mt-2 text-xs text-gray-500">

                            Minimum 8 characters required.

                        </p>

                    </div>


                    {/* CONFIRM PASSWORD */}

                    <div>

                        <label
                            htmlFor="confirm-password"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >

                            Confirm Password

                        </label>

                        <input
                            id="confirm-password"
                            type={
                                showPassword
                                    ? 'text'
                                    : 'password'
                            }
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                            autoComplete="new-password"
                            minLength={8}
                            required
                            disabled={loading}
                            className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />

                    </div>


                    {/* SUBMIT BUTTON */}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
                    >

                        {loading
                            ? 'Creating Account...'
                            : 'Sign Up'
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

                </form>


                {/* LOGIN LINK */}

                <p className="mt-8 text-center text-sm text-gray-500">

                    Already have an account?{' '}

                    <Link
                        to="/login"
                        className="font-semibold text-indigo-600 hover:underline"
                    >

                        Login

                    </Link>

                </p>

            </div>

        </div>
    )
}

export default Register
