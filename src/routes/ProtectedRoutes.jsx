import { Navigate } from 'react-router'

const ProtectedRoute = ({ children, allowedRoles }) => {
    const role = localStorage.getItem('role')

    if (!role) {
        return <Navigate to="/login" replace />
    }

    if (allowedRoles && !allowedRoles.includes(role)) {
        return <Navigate to="/login" replace />
    }

    return children
}

export default ProtectedRoute