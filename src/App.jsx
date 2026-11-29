import { BrowserRouter, Routes, Route } from 'react-router'
import ProtectedRoute from '#routes/ProtectedRoutes'
import CustomerLayout from '#layout/CustomerLayout'
import Home from '#pages/home/Home'
import Login from '#pages/auth/Login'
import SignUp from '#pages/auth/SignUp'
import Admin from '#pages/admin/Admin'
import Kitchen from '#pages/kitchen/Kitchen'
import Customer from '#pages/customer/Customer'
import Menu from '#pages/customer/Menu'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Customer (QR) */}
        <Route path="/customer" element={<CustomerLayout />}>
          <Route index element={<Customer />} />
          <Route path="menu" element={<Menu />} />
        </Route>

        {/* Staff */}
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

        <Route path="*" element={<p className="p-6">Page not found</p>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App