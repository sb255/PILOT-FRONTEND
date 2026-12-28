import { useState } from 'react'
import type { FormEvent } from 'react'

import {
    Mail,
    ArrowRight,
    ArrowLeft,
    CheckCircle,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import {
    forgotPassword
} from '../services/authService'


function ForgotPassword() {

    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [success, setSuccess] = useState(false)


    // FORGOT PASSWORD HANDLER

    const handleSubmit = async (
        e: FormEvent<HTMLFormElement>
    ) => {

        e.preventDefault()

        if (loading) return

        setLoading(true)
        setMessage('')
        setSuccess(false)

        try {

            const response = await forgotPassword(email)

            setSuccess(true)
            setMessage(response.message)

        } catch (error) {

            setMessage(
                error instanceof Error
                    ? error.message
                    : 'Unable to send reset link'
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

                        <Mail size={28} />

                    </div>

                    <h1 className="text-3xl font-bold text-gray-900">

                        Forgot Password?

                    </h1>

                    <p className="mt-2 text-sm text-gray-500">

                        Enter your registered email address
                        to receive a password reset link.

                    </p>

                </div>


                {/* FORGOT PASSWORD FORM */}

                {!success && (

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        <div>

                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >

                                Email Address

                            </label>

                            <div className="relative">

                                <Mail
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Enter your registered email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    autoComplete="email"
                                    maxLength={255}
                                    required
                                    disabled={loading}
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
                                ? 'Sending request...'
                                : 'Send Reset Link'
                            }

                            <ArrowRight size={18} />

                        </button>

                    </form>

                )}


                {/* SUCCESS MESSAGE */}

                {success && (

                    <div
                        role="status"
                        className="rounded-xl bg-green-50 p-5 text-center text-green-700"
                    >

                        <CheckCircle
                            size={36}
                            className="mx-auto mb-3"
                        />

                        <h2 className="mb-2 text-lg font-bold">

                            Check Your Email

                        </h2>

                        <p className="text-sm">

                            {message}

                        </p>

                        <p className="mt-3 text-sm">

                            The reset link is valid for
                            15 minutes. Check your spam
                            folder if needed.

                        </p>

                    </div>

                )}


                {/* ERROR MESSAGE */}

                {!success && message && (

                    <div
                        role="alert"
                        className="mt-5 rounded-xl bg-red-50 p-3 text-center text-sm text-red-700"
                    >

                        {message}

                    </div>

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

export default ForgotPassword
