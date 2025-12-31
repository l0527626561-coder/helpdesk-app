import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { RootState, AppDispatch } from '../app/store';
import { UserRole } from '../types';
import { fetchUser } from '../features/auth/authSlice';
import LoadingSpinner from './LoadingSpinner';

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { user, isAuthenticated, loading, token } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  useEffect(() => {
    // If we have a token but no user info, it means we reloaded the page.
    // Let's fetch the user details to confirm the session is valid.
    if (token && !user) {
      dispatch(fetchUser());
    }
  }, [token, user, dispatch]);

  // While the initial user fetch is happening, show a loading spinner.
  if (loading || (token && !user)) {
    return <LoadingSpinner message="טוען נתוני משתמש..." fullPage={true} />;
  }

  // If not authenticated, redirect to the login page.
  if (!isAuthenticated) {
    // שמירת הנתיב שהמשתמש ניסה להגיע אליו כדי להחזיר אותו לשם אחרי הלוגין
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If the user is authenticated but their role is not allowed, redirect to the dashboard.
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    console.error(`גישה נחסמה: התפקיד ${user.role} אינו מורשה לצפות בנתיב זה`);
    
    // שליחה לדאשבורד במקום ללוגין (כי הוא כבר מחובר, פשוט אין לו הרשאה)
    return <Navigate to="/dashboard" replace />;
  }

  // If everything is fine, render the requested component.
  return <Outlet />;
}