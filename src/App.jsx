import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import ProtectedRoute from '#routes/ProtectedRoutes'
import Login from '#pages/auth/Login'
import SignUp from '#pages/auth/SignUp'
import Admin from '#pages/admin/Admin'
import Kitchen from '#pages/kitchen/Kitchen'


const App = () => {
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <Admin />
          </ProtectedRoute>
        } />
        <Route path="/kitchen" element={
          <ProtectedRoute allowedRoles={["Kitchen"]}>
            <Kitchen />
          </ProtectedRoute>
        } />
        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
    // <Login />

  )
}

export default App