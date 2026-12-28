import { useState } from 'react'
import type { FormEvent } from 'react'

import {
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    ArrowLeft,
} from 'lucide-react'

import {
    Link,
    useNavigate,
    useSearchParams,
} from 'react-router-dom'

import {
    resetPassword
} from '../services/authService'


function ResetPassword() {

    const navigate = useNavigate()

    const [searchParams] = useSearchParams()

    // Read reset token from URL

    const token = searchParams.get('token') || ''

    const validToken = /^[a-f0-9]{64}$/.test(token)


    // React States

    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')


    // RESET PASSWORD HANDLER

    const handleResetPassword = async (
        e: FormEvent<HTMLFormElement>
    ) => {

        e.preventDefault()

        if (loading) return

        setMessage('')

        if (!validToken) {

            setMessage('Invalid password reset link')
            return
        }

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

            const response = await resetPassword(
                token,
                password
            )

            setPassword('')
            setConfirmPassword('')

            navigate('/login', {

                replace: true,

                state: {
                    message: response.message,
                },

            })

        } catch (error) {

            setMessage(
                error instanceof Error
                    ? error.message
                    : 'Password reset failed'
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

                        <Lock size={28} />

                    </div>

                    <h1 className="text-3xl font-bold text-gray-900">

                        Reset Password

                    </h1>

                    <p className="mt-2 text-sm text-gray-500">

                        Create a new password for your account.

                    </p>

                </div>


                {/* INVALID TOKEN */}

                {!validToken ? (

                    <div className="space-y-5 text-center">

                        <div
                            role="alert"
                            className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
                        >

                            Invalid password reset link.

                        </div>

                        <Link
                            to="/forgot-password"
                            className="block rounded-xl bg-indigo-600 py-3.5 font-semibold text-white hover:bg-indigo-700"
                        >

                            Request New Reset Link

                        </Link>

                    </div>

                ) : (


                    /* RESET PASSWORD FORM */

                    <form
                        onSubmit={handleResetPassword}
                        className="space-y-5"
                    >


                        {/* NEW PASSWORD */}

                        <div>

                            <label
                                htmlFor="new-password"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >

                                New Password

                            </label>

                            <div className="relative">

                                <Lock
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="new-password"
                                    type={
                                        showPassword
                                            ? 'text'
                                            : 'password'
                                    }
                                    placeholder="Enter new password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    autoComplete="new-password"
                                    minLength={8}
                                    disabled={loading}
                                    required
                                    className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-12 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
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

                            <div className="relative">

                                <Lock
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="confirm-password"
                                    type={
                                        showPassword
                                            ? 'text'
                                            : 'password'
                                    }
                                    placeholder="Confirm new password"
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(e.target.value)
                                    }
                                    autoComplete="new-password"
                                    minLength={8}
                                    disabled={loading}
                                    required
                                    className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />

                            </div>

                        </div>


                        {/* SUBMIT BUTTON */}

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
                        >

                            {loading
                                ? 'Updating Password...'
                                : 'Reset Password'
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

                        <div className="text-center">

                            <Link
                                to="/forgot-password"
                                className="text-sm font-semibold text-indigo-600 hover:underline"
                            >

                                Request New Reset Link

                            </Link>

                        </div>

                    </form>

                )}


                {/* BACK TO LOGIN */}

                <div className="mt-8 text-center">

                    <Link
                        to="/login"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:underline"
                    >

                        <ArrowLeft size={16} />

                        Back to Login

                    </Link>

                </div>

            </div>

        </div>
    )
}

export default ResetPassword
