import React, { useState, useEffect } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import axios from 'axios';
import { LoaderCircle } from 'lucide-react';
// import dotenv from 'dotenv';
// dotenv.config(); 
// --- Configuration ---
const Api =  process.env.REACT_APP_API_URL;


const ProtectedRoute = ({ allowedRoles }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem('authToken');

      if (!token) {
        navigate('/'); 
        return;
      }

      try {

        const response = await axios.get(`${Api}/verifyToken`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        console.log(response.data);

        const userRole = response.data.user.role;
        localStorage.setItem('roleId',response.data.user.id);


        if (allowedRoles.includes(userRole)) {
          setIsAuthenticated(true);
        } else {
          navigate('/unauthorized'); 
        }
      } catch (error) {
        console.error("Authentication Error:", error);
        localStorage.removeItem('authToken'); // Clear invalid token
        navigate('/'); // Redirect to login on error
      } finally {
        setIsLoading(false);
      }
    };

    verifyToken();
  }, [navigate, allowedRoles]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <LoaderCircle className="h-12 w-12 animate-spin text-indigo-600" />
      </div>
    );
  }

  return isAuthenticated ? <Outlet /> : null;
};

export default ProtectedRoute;