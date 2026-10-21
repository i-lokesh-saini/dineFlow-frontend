import { useState } from 'react'
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6"

const Input = ({ type, placeholder, value, onChange, label }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [selectedRole, setSelectedRole] = useState('');

    const toggleShowPassword = () => setShowPassword(!showPassword);

    const handleRoleChange = (e) => {
        setSelectedRole(e.target.value);
        onChange(e);
    };

    return (
        <div id='input'>
            <label className='label'>{label}</label>

            {type === 'role' ? (
                <div className="grid grid-cols-2 gap-4 w-full pt-2 pb-5">
                    {['Admin', 'Kitchen'].map((r) => (
                        <label
                            key={r}
                            htmlFor={r}
                            className={`flex items-center justify-center text-lg gap-2 cursor-pointer text-white border bg-(--neutral) py-4 transition-colors rounded-lg
                                ${selectedRole === r ? 'border-(--primary)' : 'border-mist-800'}`}
                        >
                            <input
                                type="radio"
                                id={r}
                                value={r}
                                name='role'
                                onChange={handleRoleChange}
                                className='hidden'

                            />
                            {r}
                        </label>
                    ))}
                </div>
            ) : (
                <div className="input-box">
                    <input
                        type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
                        placeholder={placeholder}
                        value={value}
                        onChange={(e) => onChange(e)}
                        className='input'
                    />
                    {type === 'password' && (
                        showPassword
                            ? <FaRegEye size={22} className='text-mist-400 cursor-pointer' onClick={toggleShowPassword} />
                            : <FaRegEyeSlash size={22} className='text-mist-400 cursor-pointer' onClick={toggleShowPassword} />
                    )}
                </div>
            )}
        </div>
    );
};

export default Input