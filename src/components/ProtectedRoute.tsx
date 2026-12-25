import { useEffect, useState } from 'react'

import {
    Navigate,
    Outlet,
} from 'react-router-dom'

import {
    AuthError,
    getCurrentUser,
} from '../services/authService'

import type {
    AuthResponse,
} from '../services/authService'


export interface ProtectedContext {
    auth: AuthResponse
    deadline: number
}


function ProtectedRoute() {

    const [context, setContext] =
        useState<ProtectedContext | null>(null)

    const [loading, setLoading] = useState(true)

    const [unauthorized, setUnauthorized] =
        useState(false)

    const [error, setError] = useState('')

    const [retry, setRetry] = useState(0)


    useEffect(() => {

        const controller = new AbortController()

        let active = true


        async function verifySession() {

            try {

                const auth = await getCurrentUser(
                    controller.signal
                )

                if (!active) return

                const remaining =
                    auth.session.expiresAt -
                    auth.session.serverTime

                if (remaining <= 0) {

                    setUnauthorized(true)
                    return
                }

                setContext({

                    auth,

                    deadline:
                        Date.now() + remaining,

                })

            } catch (err) {

                if (!active) return

                if (
                    err instanceof AuthError &&
                    err.status === 401
                ) {

                    setUnauthorized(true)

                } else {

                    setError(
                        'Unable to verify session. Check backend connection.'
                    )
                }

            } finally {

                if (active) {
                    setLoading(false)
                }
            }
        }

        void verifySession()

        return () => {

            active = false

            controller.abort()
        }

    }, [retry])


    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-gray-100">

                <p className="font-semibold text-indigo-600">

                    Verifying session...

                </p>

            </div>
        )
    }


    if (unauthorized) {

        return (

            <Navigate
                to="/login"
                replace
                state={{
                    message:
                        'Please login to continue.',
                }}
            />

        )
    }


    if (error) {

        return (

            <div className="min-h-screen flex flex-col items-center justify-center gap-4">

                <p className="text-red-600">
                    {error}
                </p>

                <button
                    onClick={() => {

                        setError('')
                        setLoading(true)
                        setRetry((value) => value + 1)

                    }}
                    className="rounded-lg bg-indigo-600 px-5 py-2 text-white"
                >

                    Retry

                </button>

            </div>
        )
    }


    if (!context) {

        return <Navigate to="/login" replace />
    }


    return <Outlet context={context} />
}

export default ProtectedRoute
