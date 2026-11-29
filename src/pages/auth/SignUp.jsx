import { useState } from 'react';
import Auth from '#components/layouts/auth/Auth';
import Heading from '#components/layouts/auth/Heading';
import Input from '#components/ui/Input';
import { Link, useNavigate } from 'react-router';
import axiosInstance from '#utils/axiosInstance';
import { API_PATHS } from '#utils/apiPaths';
import { FaCheckCircle } from "react-icons/fa";
import Cookies from 'js-cookie';



const SignUp = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [role, setRole] = useState("")
    const [confrimPassword, setConfrimPassword] = useState("")
    const [responseMessage, setResponseMessage] = useState("")

    const [error, setError] = useState("")
    const navigate = useNavigate();


    const handleSignup = async (e) => {
        e.preventDefault()
        if (!name || !email || !password || !confrimPassword || !role) {
            setError("All field are required")
            return
        }

        if (password !== confrimPassword) {
            setError("Passwords do not match")
            return
        }

        setError("")

        try {
            const res = await axiosInstance.post(API_PATHS.Auth.SIGNUP, { name, role, email, password });
            setResponseMessage(res.data.message);
            localStorage.setItem("user", JSON.stringify(res.data.user));
            localStorage.setItem("role", res.data.user.role);
            Cookies.set("token", res.data.token, {
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                expires: 7,
            });

            setTimeout(() => {
                if (res.data.user.role === "Admin") {
                    navigate("/admin")
                } else if (res.data.user.role === "Kitchen") {
                    navigate("/kitchen")
                }
            }, 2000);

        } catch (err) {
            console.log(err.response?.data);
            setError(err.response?.data?.message || "Something went wrong");
        }
    }

    return (
        <section id='signup'>
            <Auth page="signup">
                <Heading className="mb-5" />
                <div className='flex flex-col items-center justify-center bg-neutral-900 border border-mist-800 rounded-xl gap-3 w-full py-8 px-10 lg:py-10 lg:px-20'>
                    <div className="title pb-5 w-full text-center">
                        <h3 className='text-2xl font-bold text-white'>Welcome</h3>
                        <p className='text-base text-neutral-400'>SignUp to Join our Team</p>
                    </div>
                    <p className={`text-green-800 w-full bg-green-200 text-sm p-2 border border-green-500 rounded-md flex items-center gap-2  ${responseMessage ? "block" : "hidden"}`}><FaCheckCircle />{responseMessage}</p>
                    <form onSubmit={handleSignup} className='w-full'>
                        <div className="user flex flex-row gap-3">
                            <Input type="text" placeholder="Enter Your Full Name" onChange={(e) => { setName(e.target.value); setError("") }} label="Name" />
                            <Input type="email" placeholder="Enter Your Email" onChange={(e) => { setEmail(e.target.value); setError("") }} label="Email" />
                        </div>
                        <Input type="role" placeholder="Enter Your Role" onChange={(e) => { setRole(e.target.value); setError("") }} label="Role" />
                        <div className="password flex flex-row gap-3">
                            <Input type="password" placeholder="Enter Your Password" onChange={(e) => { setPassword(e.target.value); setError("") }} label="Password" />
                            <Input type="password" placeholder="Confirm Your Password" onChange={(e) => { setConfrimPassword(e.target.value); setError("") }} label="Confrim Password" />
                        </div>
                        {error && <p className='text-red-500 text-xs'>{error}</p>}
                        <button type="submit" className='btn'>
                            SignUp
                            {/* <span><LuArrowRight /></span> */}
                        </button>
                        <p className='text-center text-mist-300 pt-5'>Already have an account? <Link to="/login" className='text-(--primary) font-bold'>Login</Link></p>
                    </form>
                </div>
            </Auth>
        </section>
    )
}

export default SignUp