'use client'

import Link from 'next/link';
import React, { useEffect, useState } from 'react'

const Navbar = () => {
    const [menuShown, setMenuShown] = useState(false);
    const [scrolled, setScrolled] = useState(false)

    const menuItems = [
        {
            label: (<span>Solutions <i className="fa-solid fa-angle-down"></i></span>),
            onClick: () => alert("Solutions clicked")
        },
        {
            label: (<span>Pricing </span>),
            onClick: () => alert("Pricing clicked")
        },
        {
            label: (<span>Resources <i className="fa-solid fa-angle-down"></i></span>),
            onClick: () => alert("Resources clicked")
        },
        {
            label: (<span>Enterprise</span>),
            onClick: () => alert("Enterprise clicked")
        },
        {
            label: (<span>What's new <i className="fa-solid fa-angle-down"></i></span>),
            onClick: () => alert('me ra vici')
        },
    ];

    useEffect(() => {
        function scroll() {
            if (window.scrollY > 50) {
                console.log(window.scrollY)
                setScrolled(true)
            } else {
                setScrolled(false)
            }
        }

        window.addEventListener('scroll', scroll)
        scroll()

        return () => window.removeEventListener('scroll', scroll)
    }, [])

    const menuButton = () => setMenuShown(prev => !prev);


    return (
        <div className={`${scrolled || menuShown ? 'bg-black' : 'bg-transperent'}  w-full fixed top-0 z-50`}>
            {/* Navbar container */}
            <div className='max-w-7xl mx-auto px-4 py-3 flex justify-between items-center'>

                {/* Left side: Logo + desktop menu */}
                <div className='flex items-center gap-12'>
                    {/* Logo */}
                    <div className='flex items-center gap-2'>
                        <img src="logo.svg" alt="logo" width={25} />
                        <h1 className='italic font-bold text-2xl text-white'>Shopify</h1>
                    </div>

                    {/* Desktop menu */}
                    <div className='hidden lg:flex gap-6'>
                        {menuItems.map((item, i) => (
                            <div key={i} onClick={item.onClick} className='cursor-pointer'>
                                <span className='text-white'>{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right side: Buttons + mobile menu button */}
                <div className='flex items-center gap-3'>

                    {/* Desktop Buttons */}
                    <div className='flex items-center gap-3'>
                        <Link href="/login">
                            <button className='cursor-pointer underline max-lg:hidden mr-2 font-bold text-md'>
                                Log in
                            </button>
                        </Link>
                        <Link href="/signup">
                            <button className='max-lg:underline cursor-pointer text-lg text-white min-lg:text-black min-lg:bg-white py-2 px-5 rounded-3xl'>
                                Start for free
                            </button>
                        </Link>
                    </div>

                    <button onClick={menuButton} className='text-white min-lg:hidden'>
                        <i className={`${menuShown ? 'fa-solid fa-xmark text-xl' : 'fa-solid fa-bars text-lg'}`}></i>
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {menuShown && (
                <div className="flex flex-col justify-between h-[90vh] mt-4 border-t bg-black shadow-lg text-2xl">

                    {/* Menu items scrollable */}
                    <div className="flex-1 overflow-y-auto">
                        {menuItems.map((item, i) => (
                            <div
                                key={i}
                                onClick={item.onClick}
                                className="px-4 py-2 cursor-pointer flex flex-col items-start gap-2"
                            >
                                {item.label}
                            </div>
                        ))}
                    </div>
                    {/*MOBILEEEEEEEEE ****************  Bottom buttons */}
                    <div className="p-4 border-t-2 flex flex-col">

                        {/* Bottom buttons */}
                        <div className="p-4 border-t-2 flex flex-col">
                            <Link href="/login">
                                <button className="w-full py-2 bg-transparent text-white border-[3px] rounded-3xl border-white">
                                    Log in
                                </button>
                            </Link>
                            <Link href="/signup">
                                <button className="mt-3 mb-3 w-full py-2 bg-white text-black border-[3px] border-white rounded-3xl">
                                    Start for free
                                </button>
                            </Link>
                        </div>


                    </div>
                </div>
            )}
        </div>
    )
}

export default Navbar;
