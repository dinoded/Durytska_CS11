import { Navigate } from 'react-router-dom'

export const ProtectedRoute = ({ children }) => {
    const isAuth = Boolean(localStorage.getItem('token'))

    if (!isAuth) {
        return <Navigate to="/login" replace />
    }

    return children
}
