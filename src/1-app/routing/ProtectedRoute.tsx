import { Navigate, Outlet } from 'react-router';
import { useAuthContext } from '../../6-shared/lib/authContext.ts';

export function ProtectedRoute() {
    const { accessToken } = useAuthContext();
console.log('accessToken', accessToken)
    return accessToken ? <Outlet /> : <Navigate to="/login" replace />;
}
