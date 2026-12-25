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
