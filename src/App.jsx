import {  HashRouter, Routes, Route, Navigate, replace, Router, data} from 'react-router';
import './App.css'
import { useState, useEffect } from "react";

import Login from "./Login";
import useFetches from './costumizeUse/useFetches';
import Upload from './comonents/Upload';
import ProfileHeader from './comonents/ProfileHeader';
import ResetPassword from "./ResetPassword";
import Singin from './comonents/Sign';
import Dashboard from './Dashboard';
import Admin from "./Admin";
import AdminApprovalitem from './AdminApprovalItem';
import ReturnConfirmation from './ReturnConfirmation';


function ProtectedRoute({ children }) {
    const { data, loading} = useFetches(
        "http://localhost/backend/check.php"
    );

    // Wait for API response
   
  
    if (loading) {
        return <p>Checking authentication...</p>;
    }

    // Redirect if not authenticated
    if (!data?.authenticated) {
        return <Navigate to="/" replace />;
    }

    return children;
}






function App() {

  const [login, setLogin] = useState(null);
  const [name, setName] = useState(null);
  const [role, setRole] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function checkSession() {

      try {
        const response = await fetch(
          "http://localhost/backend/session.php",
          {
            credentials: "include"
          }
        );

        const result = await response.json();

        if (result.isLogin) {
          setLogin(true);
          setName(result.name);
          setRole(result.role);
        } else {
          setLogin(false);
          setName(null);
          setRole(null);
        }

      } catch (error) {
        console.error("Session checking failed:", error);
        setLogin(false);
      } finally {
        setLoading(false);
      }
    }

    checkSession();

  }, []);

  if (loading) {
    return <p>Checking authentication...</p>;
  }

  return (
  
    <HashRouter>
    
     <ProfileHeader
        isLogin={login}
        name={name}
        role={role}
      />

      <Routes>

        <Route
          path="/"
          element={
            <Login
              showRole={setRole}
            />
          }
        />

        <Route
          path="/upload"
          element={
            <ProtectedRoute>
              <Upload  role = {role}/>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard role = {role} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/approveaccount"
          element={
            <ProtectedRoute>
              <Admin role = {role} />
            </ProtectedRoute>
          }
        />

           <Route path='/adminapprovalaccount'  element={
            <ProtectedRoute>
              <Admin role = {role} />
            </ProtectedRoute>
          }/>
        

        <Route path="/reset" element={<ResetPassword />} />
        <Route path="/signin" element={<Singin />} />
        
        <Route path='/returnconfirmation' element={
            <ProtectedRoute>
              <ReturnConfirmation role = {role}/>
            </ProtectedRoute>
          }/>
           
           <Route path='/adminapprovalitem' element={
            <ProtectedRoute>
              <AdminApprovalitem role = {role}/>
            </ProtectedRoute>
          }/>
        
        
        </Routes>
      </HashRouter>
  );
}

export default App;