import {
    Routes,
    Route,
    Navigate,
} from 'react-router-dom'

import Login from './pages/Login'

import Dashboard from './pages/Dashboard'

import ProtectedRoute from './components/ProtectedRoute'


function App() {

    return (

        <Routes>

            {/* DEFAULT ROUTE */}

            <Route
                path="/"
                element={
                    <Navigate
                        to="/dashboard"
                        replace
                    />
                }
            />


            {/* PUBLIC ROUTE */}

            <Route
                path="/login"
                element={<Login />}
            />


            {/* PROTECTED ROUTE */}

            <Route element={<ProtectedRoute />}>

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

            </Route>


            {/* INVALID URL */}

            <Route
                path="*"
                element={
                    <Navigate
                        to="/"
                        replace
                    />
                }
            />

        </Routes>
    )
}

export default App
