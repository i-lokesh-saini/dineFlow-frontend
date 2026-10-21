import React from 'react'

const Auth = ({ children, page }) => {
    return (
        <>
            <div className="auth">
                <div className="layer">
                    <div className={`w-full md:w-1/2 lg:w-1/3 mx-auto py-10 ${page === "signup" ? "lg:w-2/5" : "lg:w-1/3"}`}>
                        {children}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Auth