'use client'

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import Commerce from './heropage/Commerce';
import Entrepreneurs from './heropage/Entrepreneurs';




const Heropage = () => {
    const [text, setText] = useState(0)

    const changingText = ['Solo flier', 'category creator', 'global empire', 'store they lin up for', 'unicorn startup']

    useEffect(() => {
        const interval = setInterval(() => {
            setText((prev) => (prev + 1) % changingText.length);
        }, 3000);

        return () => clearInterval(interval); // cleanup
    }, []);

    return (
        <>
            <section className='hero-section'>
                <div className='max-w-7xl mx-auto h-screen pt-8'>
                    <div className='h-screen flex flex-col items-start justify-center gap-y-4 mt-20'>
                        <div className='flex flex-col text-8xl max-lg:text-6xl max-md:3xl gap-y-4 cursor-default'>
                            <h1>Be the next</h1>
                            {/* Changing text do it later | done*/}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={text} // important for triggering animation on change
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    {changingText[text]}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                        <div className='w-full max-w-2/6 max-lg:max-w-4/5 mt-8'>
                            <p className='wrap text-3xl max-lg:text-2xl '>Dream big, build fast, and grow far on Shopify</p>
                        </div>
                        <div className='flex w-full items-center mx-auto justify-between mt-4
                max-md:flex-col  max-md:justify-center'>
                            <button className='bg-white text-black py-2.5 px-6 rounded-3xl text-bold text-xl cursor-pointer
                    max-md:w-full hover:bg-gray-100/75'>
                                start for free
                            </button>
                            <button className='text-xl mt-4 max-md:underline cursor-pointer hover:bg-gray-200/50 px-4 py-2.5 rounded-3xl'>
                                Why we build Shopify?
                            </button>
                        </div>
                    </div>
                </div>
            </section>


            {/* from her new pages */}
            <Commerce />
            <Entrepreneurs />
        </>
    );
};

export default Heropage;
