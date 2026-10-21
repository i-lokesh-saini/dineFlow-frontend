import React from 'react'
import { brandIdentity } from '#constants/index';

const Heading = () => {
    return (
        <section id="heading">
            <div className='flex flex-col items-center justify-center py-8'>
                {brandIdentity.logo ?
                    <div className="logo">
                        <img src={brandIdentity.logo} alt={brandIdentity.branndName} className='w-30 h-30' />
                    </div> :
                    <>
                        <h1 className='heading'>{brandIdentity.branndName}</h1>
                        <p className='title'>{brandIdentity.title}</p>
                    </>
                }
            </div>
        </section>
    )
}

export default Heading