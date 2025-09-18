'use client';

import React, { useState } from "react";
import { 
  signInWithGoogle, 
  signInWithGithub,  
  signInWithEmail 
} from '../auth';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <section className="min-h-screen flex items-center justify-center 
            bg-gradient-to-br from-gray-900 via-emerald-800 to-black text-black">
            <div className="bg-white bg-opacity-90 p-8 rounded-2xl shadow-xl w-full max-w-md">
                <div className='flex items-center justify-start'>
                    <img src="/logo.svg" alt="logo" className='w-[1.5rem] p-0' />
                    <a href="/">
                    <h2 className='text-xl font-bold italic'>Shopify</h2>
                    </a>
                </div>

                <div className='flex flex-col pt-7'>
                    <h1 className='text-xl font-bold'>Login</h1>
                    <h2 className='text-sm text-green-800'>Continue to Shopify</h2>
                </div>

                <form className='w-full flex flex-col pt-8' onSubmit={e => e.preventDefault()}>
                    <h3 className='text-sm mb-1'>Email</h3>
                    <input 
                        type="email" 
                        className='border-2 rounded-lg py-2 px-2 mb-3'
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                    <button 
                        type="button"
                        onClick={() => signInWithEmail(email, password)}
                        className='bg-black/75 py-3 mt-2 rounded-lg text-white hover:bg-black/90'
                    >
                        Sign In with Email
                    </button>
                    <button 
                        onClick={() => alert("Passkey login not implemented yet")}
                        className="bg-gray-200 py-3 rounded-lg hover:bg-gray-100 mt-3"
                    >
                        <i className="fa-solid fa-key"></i> Sign in with Passkey
                    </button>
                </form>

                <div className="w-full flex items-center justify-center pt-3 pb-3 gap-3">
                    <div className="flex-1 h-px bg-gray-300"></div>
                    <span className="text-gray-500">or</span>
                    <div className="flex-1 h-px bg-gray-300"></div>
                </div>

                <div className="flex justify-between gap-3 w-full">
                    <button 
                        onClick={signInWithGoogle}
                        className="bg-gray-200 px-[3rem] py-[0.75rem] rounded-lg text-black text-xl hover:text-lg cursor-pointer"
                    >
                        <i className="fa-brands fa-google"></i>
                    </button>
                    <button 
                        onClick={signInWithGithub}
                        className="bg-gray-200 px-[3rem] rounded-lg text-black text-xl hover:text-lg cursor-pointer"
                    >
                        <i className="fa-brands fa-github"></i>
                    </button>
                    <button 
                        onClick={signInWithGithub}
                        className="bg-gray-200 px-[3rem] rounded-lg text-black/50 text-2xl hover:text-xl cursor-pointer"
                    >
                        <i className="fa-brands fa-apple"></i>
                    </button>
                </div>
                <div className="mt-4">
                    <h1 className="text-sm">new to shopify?
                        <a className="text-blue-700 ml-1.5 cursor-pointer" href="/">get started <i className="fa-solid fa-arrow-right-long"></i></a>
                    </h1>
                </div>
                <div>
                    <ul className="flex text-sm gap-2 mt-5 text-gray-600/50 cursor-pointer">
                        <li>help</li>
                        <li>privacy</li>
                        <li>terms</li>
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default Login;
