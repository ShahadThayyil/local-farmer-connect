import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  useEffect(() => {
    if (!isLoggedIn) {
      Swal.fire({
        title: 'Access Denied',
        text: 'Please login to list your harvest on the marketplace.',
        icon: 'warning',
        confirmButtonColor: '#059669', // emerald-600
        confirmButtonText: 'Go to Login'
      });
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;