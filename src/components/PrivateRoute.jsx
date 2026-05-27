import { Navigate } from 'react-router-dom';

function PrivateRoute({ children }) {
  const userData = localStorage.getItem('user-data');
  
  if (!userData) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

export default PrivateRoute;
