import Customer from '#pages/customer/Customer'
import { useState } from 'react'
import { Outlet, useSearchParams } from 'react-router'

const CustomerLayout = () => {
    const [searchParams] = useSearchParams()
    const token = searchParams.get('token')


    const [isWide] = useState(() => window.innerWidth > 768)

    if (isWide) return <Navigate to="/login" replace />

    if (!token) return (
        <div className='customer'>
            <div className="layer h-screen w-full flex flex-col justify-center items-center gap-3">
                <img src="/scan.gif" alt='scan' className='w-60 h-60 rounded-2xl border-4 border-neutral-600' />
                <p className="p-6 bg-error text-neutral-950 border-4 border-red-400 rounded-sm text-xl ">Scan the QR code on your table.</p>
            </div>
        </div>
    )
    const tableNumber = token.split('@')[1];

    return (
        <main className="min-h-screen">
            {/* shared header or cart button goes here */}
            <Outlet context={{ tableNumber }} />
        </main>
    )
}

export default CustomerLayout