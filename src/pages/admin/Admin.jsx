import React from 'react'
import { useNavigate } from 'react-router'
import Cookies from 'js-cookie';


const Admin = () => {
    const navigate = useNavigate()
    const handleLogout = () => {
        localStorage.clear();
        Cookies.remove('token')
        navigate("/login");
    };

    return (
        <div>
            <h1>Admin</h1>
            <button onClick={handleLogout} className='bg-(--primary) text-white text-base p-2 cursor-pointer'>Logout</button>
        </div>
    )
}

export default Admin