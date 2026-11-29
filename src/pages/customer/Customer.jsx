import React from 'react'
import { useNavigate, useLocation, useOutletContext } from "react-router"
import { brandIdentity } from '#constants/index'
import { useState } from 'react'
import Alert from '#components/ui/Alert'


const Customer = (token) => {

    const [name, setname] = useState("")
    const [error, setError] = useState("")

    const { tableNumber } = useOutletContext()
    const { search } = useLocation()




    const navigate = useNavigate()



    const handleSubmit = (e) => {
        e.preventDefault()
        if (!name.trim()) {
            setError('Enter your name to start order')
            return
        }
        // continue to the menu
        navigate({ pathname: '/customer/menu', search })

    }




    return (
        <>
            <div className='customer'>
                <div className="layer h-screen w-full flex justify-center items-center">
                    {/* <h1 className="text-white text-4xl">Customer</h1>                     {!token && <Entry />}*/}

                    {/* <Entry /> */}
                    <div className="text-white text-3xl text-center bg-black/10 backdrop-blur-md p-15 border-2 border-neutral-500 rounded-md">
                        <div className="logo flex justify-center">
                            <img src="/logo.png" alt='logo' className='w-20 h-20' />
                        </div>
                        <div className="flex flex-col gap-2 ">
                            <p className='headline-lg'>Welcome to  {brandIdentity.branndName}</p>
                            {/* <h3 className='headline-lg'>{brandIdentity.branndName}</h3> */}
                            <p className='headline-lg text-primary'>Table <span>{tableNumber}</span> </p>
                        </div>

                        <form onSubmit={handleSubmit} className="customer-details flex flex-col gap-3 border-2 p-5 mt-10 border-neutral-500">
                            <Alert type="error" message={error} onClose={() => setError('')} />
                            <label htmlFor="name" className='body-sm text-left text-primary'>Enter your name</label>
                            <input type="text" id="name" value={name} onChange={(e) => { setname(e.target.value); setError('') }} className="rounded-sm border border-primary px-4 py-2 text-base" />
                            <button type="submit" className="bg-primary text-background rounded-full px-6 py-3 text-base">
                                Start order
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Customer