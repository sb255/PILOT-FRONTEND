import {
    Routes,
    Route,
    Navigate,
} from 'react-router-dom'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Register from './pages/Register'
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


            {/* LOGIN ROUTE */}

            <Route
                path="/login"
                element={<Login />}
            />


            {/* FORGOT PASSWORD ROUTE */}

            <Route
                path="/forgot-password"
                element={<ForgotPassword />}
            />


            {/* RESET PASSWORD ROUTE */}

            <Route
                path="/reset-password"
                element={<ResetPassword />}
            />


            {/* PROTECTED ROUTES */}

            <Route element={<ProtectedRoute />}>

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

            </Route>
      
	    {/* REGISTER ROUTE */}

	    <Route
    		     path="/register"
    		     element={<Register />}
		/>
	   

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
