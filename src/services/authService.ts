export interface User {
    id: string
    name: string
    email: string
    role: string
}


export interface Session {
    authenticatedAt: number
    expiresAt: number
    serverTime: number
    maxAge: number
}


export interface AuthResponse {
    user: User
    session: Session
}


export class AuthError extends Error {

    status: number

    constructor(message: string, status: number) {

        super(message)
        this.status = status
    }
}


// REGISTER API

export async function registerUser(
    name: string,
    email: string,
    password: string
): Promise<{ user: User }> {

    const response = await fetch('/api/auth/register', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json',
        },

        credentials: 'include',

        body: JSON.stringify({
            name,
            email,
            password,
        }),
    })

    const data = await response.json()

    if (!response.ok) {

        throw new AuthError(
            typeof data.error === 'string'
                ? data.error
                : 'Registration failed',
            response.status
        )
    }

    return data
}


// LOGIN API

export async function loginUser(
    email: string,
    password: string
): Promise<AuthResponse> {

    const response = await fetch('/api/auth/login', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json',
        },

        credentials: 'include',

        body: JSON.stringify({
            email,
            password,
        }),
    })

    const data = await response.json()

    if (!response.ok) {

        throw new AuthError(
            typeof data.error === 'string'
                ? data.error
                : 'Login failed',
            response.status
        )
    }

    return data
}


// CURRENT USER API

export async function getCurrentUser(
    signal?: AbortSignal
): Promise<AuthResponse> {

    const response = await fetch('/api/auth/me', {

        method: 'GET',
        credentials: 'include',
        cache: 'no-store',
        signal,
    })

    if (!response.ok) {

        throw new AuthError(
            response.status === 401
                ? 'Session expired or login required'
                : 'Unable to verify session',
            response.status
        )
    }

    return response.json()
}


// LOGOUT API

export async function logoutUser(): Promise<void> {

    const response = await fetch('/api/auth/logout', {

        method: 'POST',
        credentials: 'include',
    })

    if (!response.ok) {

        throw new AuthError(
            'Logout failed',
            response.status
        )
    }
}


// FORGOT PASSWORD API

export async function forgotPassword(
    email: string
): Promise<{ message: string }> {

    const response = await fetch(
        '/api/auth/forgot-password',
        {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
            },

            credentials: 'include',

            body: JSON.stringify({
                email,
            }),
        }
    )

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {

        throw new AuthError(
            typeof data.error === 'string'
                ? data.error
                : 'Unable to send password reset link',
            response.status
        )
    }

    return {
        message:
            typeof data.message === 'string'
                ? data.message
                : 'If an account exists, a reset link will be sent.',
    }
}


// RESET PASSWORD API

export async function resetPassword(
    token: string,
    password: string
): Promise<{ message: string }> {

    const response = await fetch(
        '/api/auth/reset-password',
        {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
            },

            credentials: 'include',

            body: JSON.stringify({
                token,
                password,
            }),
        }
    )

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {

        throw new AuthError(
            typeof data.error === 'string'
                ? data.error
                : 'Unable to reset password',
            response.status
        )
    }

    return {
        message:
            typeof data.message === 'string'
                ? data.message
                : 'Password updated successfully.',
    }
}
