import { useEffect, useState } from 'react'

import {
    useNavigate,
    useOutletContext,
} from 'react-router-dom'

import {
    ShieldCheck,
    LogOut,
    Clock,
    User,
    Mail,
} from 'lucide-react'

import {
    AuthError,
    getCurrentUser,
    logoutUser,
} from '../services/authService'

import type {
    ProtectedContext,
} from '../components/ProtectedRoute'


function Dashboard() {

    const navigate = useNavigate()

    const { auth, deadline } =
        useOutletContext<ProtectedContext>()

    const { user, session } = auth

    const [remaining, setRemaining] = useState(
        () => Math.max(
            0,
            Math.ceil(
                (deadline - Date.now()) / 1000
            )
        )
    )

    const [loggingOut, setLoggingOut] =
        useState(false)

    const [error, setError] = useState('')


    // SESSION COUNTDOWN

    useEffect(() => {

        function updateTimer() {

            const seconds = Math.max(
                0,
                Math.ceil(
                    (deadline - Date.now()) / 1000
                )
            )

            setRemaining(seconds)

            if (seconds === 0) {

                navigate('/login', {

                    replace: true,

                    state: {
                        message:
                            'Session expired. Please login again.',
                    },

                })
            }
        }

        updateTimer()

        const interval = window.setInterval(
            updateTimer,
            250
        )

        return () => {

            window.clearInterval(interval)
        }

    }, [deadline, navigate])


    // PERIODIC BACKEND SESSION VERIFICATION

    useEffect(() => {

        let active = true

        let checking = false

        const controller = new AbortController()


        async function verifySession() {

            if (checking) return

            checking = true

            try {

                await getCurrentUser(
                    controller.signal
                )

                if (active) {
                    setError('')
                }

            } catch (err) {

                if (!active) return

                if (
                    err instanceof AuthError &&
                    err.status === 401
                ) {

                    navigate('/login', {

                        replace: true,

                        state: {
                            message:
                                'Session expired or revoked. Please login again.',
                        },

                    })

                } else {

                    setError(
                        'Session verification temporarily unavailable.'
                    )
                }

            } finally {

                checking = false
            }
        }


        const interval = window.setInterval(
            () => void verifySession(),
            10000
        )

        const handleFocus = () => {
            void verifySession()
        }

        window.addEventListener(
            'focus',
            handleFocus
        )

        return () => {

            active = false

            controller.abort()

            window.clearInterval(interval)

            window.removeEventListener(
                'focus',
                handleFocus
            )
        }

    }, [navigate])


    // MANUAL LOGOUT

    const handleLogout = async () => {

        if (loggingOut) return

        setLoggingOut(true)
        setError('')

        try {

            await logoutUser()

            navigate('/login', {

                replace: true,

                state: {
                    message:
                        'You have been logged out successfully.',
                },

            })

        } catch {

            setError(
                'Logout failed. Please try again.'
            )

        } finally {

            setLoggingOut(false)
        }
    }


    // TIMER FORMAT

    const minutes = String(
        Math.floor(remaining / 60)
    ).padStart(2, '0')

    const seconds = String(
        remaining % 60
    ).padStart(2, '0')


    const totalSeconds = session.maxAge / 1000

    const progress = Math.min(
        100,
        Math.max(
            0,
            (remaining / totalSeconds) * 100
        )
    )

    const expiringSoon = remaining <= 20


    return (

        <div className="min-h-screen bg-gray-100">

            {/* HEADER */}

            <header className="border-b border-gray-200 bg-white px-6 py-4">

                <div className="mx-auto flex max-w-6xl items-center justify-between">

                    <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white">

                            P

                        </div>

                        <h1 className="text-xl font-bold text-gray-900">

                            PILOT Dashboard

                        </h1>

                    </div>


                    <button
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                    >

                        <LogOut size={18} />

                        {loggingOut
                            ? 'Logging out...'
                            : 'Logout'
                        }

                    </button>

                </div>

            </header>


            {/* MAIN CONTENT */}

            <main className="mx-auto max-w-4xl px-5 py-10">


                {/* WELCOME */}

                <div className="mb-8">

                    <h2 className="text-4xl font-bold text-gray-900">

                        Welcome, {user.name}!

                    </h2>

                    <p className="mt-2 text-gray-500">

                        You have successfully logged into your account.

                    </p>

                </div>


                {/* ERROR */}

                {error && (

                    <div
                        role="alert"
                        className="mb-5 rounded-xl bg-amber-50 p-4 text-amber-700"
                    >

                        {error}

                    </div>

                )}


                {/* SESSION CARD */}

                <div className="mb-6 rounded-2xl bg-white p-8 shadow-sm">

                    <div className="flex items-center gap-3">

                        <ShieldCheck
                            size={32}
                            className="text-green-600"
                        />

                        <div>

                            <h3 className="text-xl font-bold text-gray-900">

                                Session Active

                            </h3>

                            <p className="text-sm text-gray-500">

                                Session-based authentication

                            </p>

                        </div>

                    </div>


                    {/* TIMER */}

                    <div className="mt-8 rounded-2xl bg-gray-50 p-8 text-center">

                        <Clock
                            size={28}
                            className="mx-auto mb-3 text-gray-500"
                        />

                        <p className="text-sm font-medium text-gray-500">

                            Session expires in

                        </p>

                        <div
                            className={`my-4 text-6xl font-bold tabular-nums ${
                                expiringSoon
                                    ? 'text-red-600'
                                    : 'text-green-600'
                            }`}
                        >

                            {minutes}:{seconds}

                        </div>


                        {/* PROGRESS BAR */}

                        <div className="h-3 overflow-hidden rounded-full bg-gray-200">

                            <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                    expiringSoon
                                        ? 'bg-red-500'
                                        : 'bg-green-500'
                                }`}
                                style={{
                                    width: `${progress}%`,
                                }}
                            />

                        </div>


                        <p className="mt-4 text-sm text-gray-500">

                            You will be automatically logged out
                            when your session expires.

                        </p>

                    </div>


                    {/* EXPIRY WARNING */}

                    {expiringSoon && (

                        <div className="mt-4 rounded-xl bg-red-50 p-4 text-center text-sm font-semibold text-red-600">

                            Your session is about to expire.

                        </div>

                    )}

                </div>


                {/* USER INFORMATION */}

                <div className="rounded-2xl bg-white p-8 shadow-sm">

                    <h3 className="mb-6 text-xl font-bold text-gray-900">

                        Account Information

                    </h3>


                    <div className="space-y-5">

                        <div className="flex items-center gap-4">

                            <User
                                size={22}
                                className="text-indigo-600"
                            />

                            <div>

                                <p className="text-sm text-gray-500">

                                    Name

                                </p>

                                <p className="font-semibold text-gray-900">

                                    {user.name}

                                </p>

                            </div>

                        </div>


                        <div className="flex items-center gap-4">

                            <Mail
                                size={22}
                                className="text-indigo-600"
                            />

                            <div>

                                <p className="text-sm text-gray-500">

                                    Email

                                </p>

                                <p className="font-semibold text-gray-900">

                                    {user.email}

                                </p>

                            </div>

                        </div>


                        <div className="border-t pt-4">

                            <p className="text-sm text-gray-500">

                                User Role

                            </p>

                            <p className="font-semibold capitalize">

                                {user.role}

                            </p>

                        </div>


                        <div className="border-t pt-4">

                            <p className="text-sm text-gray-500">

                                Session Duration

                            </p>

                            <p className="font-semibold">

                                {totalSeconds} seconds

                            </p>

                        </div>


                        <div className="border-t pt-4">

                            <p className="text-sm text-gray-500">

                                Authentication Method

                            </p>

                            <p className="font-semibold">

                                HttpOnly Session Cookie

                            </p>

                        </div>

                    </div>

                </div>

            </main>

        </div>
    )
}

export default Dashboard
