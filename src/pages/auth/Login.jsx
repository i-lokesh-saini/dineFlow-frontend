import React, { useState } from 'react';
import Heading from '#components/layouts/auth/Heading';
import Auth from '#components/layouts/auth/Auth';
import { Link, useNavigate } from "react-router";
import Input from '#components/ui/Input';
import axiosInstance from '#utils/axiosInstance';
import { API_PATHS } from '#utils/apiPaths';
import Cookies from 'js-cookie';



const Login = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            setError("Enter Your Email & Password");
            return;
        }

        setError("")

        try {
            const res = await axiosInstance.post(API_PATHS.Auth.LOGIN, { email, password });
            console.log(res.data);
            localStorage.setItem("user", JSON.stringify(res.data));
            localStorage.setItem("role", res.data.role);
            Cookies.set("token", res.data.token, {
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                expires: 7,
            });

            if (res.data.role === "Admin") {
                navigate("/admin")
            } else if (res.data.role === "Kitchen") {
                navigate("/kitchen")
            }
        } catch (err) {
            console.log(err);
        }
    }

    return (
        <section id='login'>
            <Auth page="login">
                <Heading className="mb-5" />
                <div className='flex flex-col items-center justify-center bg-neutral-900 border border-mist-800 rounded-md gap-3 w-full py-8 px-10 lg:py-10 lg:px-20'>
                    <div className="title pb-5 w-full text-center">
                        <h3 className='text-2xl font-bold text-white'>Welcome Back</h3>
                        <p className='text-base text-neutral-400'>Login to access your account</p>
                    </div>
                    <form onSubmit={handleLogin} className='w-full'>
                        <Input type="email" placeholder="Enter Your Email" onChange={(e) => { setEmail(e.target.value); setError("") }} label="Email" />
                        <Input type="password" placeholder="Enter Your Password" onChange={(e) => { setPassword(e.target.value); setError("") }} label="Password" />
                        {error && <p className='text-red-500 text-xs'>{error}</p>}
                        <button type="submit" className='btn'>
                            Login
                            {/* <span><LuArrowRight /></span> */}
                        </button>
                        <p className='text-center text-mist-300 pt-5'>Don't have an account? <Link to="/signup" className='text-(--primary) font-bold'>SignUp</Link></p>
                    </form>
                </div>
            </Auth>
        </section>
    )
}

export default Login