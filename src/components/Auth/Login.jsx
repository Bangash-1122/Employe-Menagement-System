import React, { useState } from "react";

function Login({ handleLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        handleLogin(email, password);
        setEmail("");
        setPassword("");
    }

    return (
        <div className="flex h-screen w-screen items-center justify-center">
            <div className='border-2 border-emerald-600 p-20 rounded-xl'>
                <form className="flex flex-col items-center justify-center" onSubmit={(e) => handleSubmit(e)}>
                    <input required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="outline-none bg-transparent border-2 border-emerald-600 rounded-full text-gray-400 text-xl py-3 px-5 placeholder:text-gray-400"
                    type="email"
                    placeholder="Enter your email"
                    />
                    <input required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="outline-none bg-transparent border-2 border-emerald-600 rounded-full mt-3 text-gray-400 text-xl py-3 px-5 placeholder:text-gray-400"
                    type="password"
                    placeholder="Enter your password"/>
                    <button
                    type="Log in"
                    className="text-white mt-5 outline-none  border-none bg-emerald-600 rounded-full text-xl py-3 px-5 placeholder:text-white"
                    >
                    Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;
