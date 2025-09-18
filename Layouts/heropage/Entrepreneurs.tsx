'use client'

import React from 'react'


const Entrepreneurs = () => {

    const ADImg = [{
        label: 'Get started fast',
        img: {
            first: '/Enterpreneurs/fast1.png',
            second: '/Enterpreneurs/fast2.png'
        },
        description: `Solo seller Megan Bre Camp started Summer
                Solace Tallow to sell her organic candles and 
                skincare online and at local farmers markets.`
    }, {
        label: 'Grow as big as you want',
        img: {
            first: '/Enterpreneurs/gymshark1.png',
            second: '/Enterpreneurs/gymshark2.png'
        },
        description: `Athleisure brand Gymshark grew from working 
                out of a garage to the global juggernaut 
                it is today, with $500M+ sales annually.`
    }, {
        label: 'Raise the bar',
        img: {
            first: '/Enterpreneurs/bar1.png',
            second: '/Enterpreneurs/bar2.png'
        },
        description: `With the help of Shopify for enterprise,
                Mattel sells their iconic toys direct 
                to customers around the world.`
    }]


    return (
        <section className='h-screen border-t-2 min-md:mt-[3rem] max-md:mt-0'>
            <div className='max-w-7xl mx-auto'>
                <div className='flex max-md:flex-col items-center min-lg:items-end justify-between min-lg:gap-[4rem] max-lg:gap-[2rem]'>
                    <div className='min-lg:max-w-2/4'>
                        <span className='min-lg:text-5xl text-4xl wrap'>For everyone from    entrepreneurs to enterprise</span>
                    </div>
                    <div className='min-lg:max-w-2/4 '>
                        <span className='text-gray-200/50 text-lg'>Millions of merchants of every size have collectively
                            made over $1,000,000,000,000 in sales on Shopify.</span>
                    </div>
                </div>
                <div className="mt-7 flex space-x-4   md:overflow-visible">
                    {ADImg.map((content, i) => (
                        <div
                            key={i}
                            className="min-w-[280px] group md:min-w-0 md:flex-shrink md:w-1/3"
                        >
                            {/* Image wrapper with hover swap */}
                            <div className="relative h-[280px] rounded-xl overflow-hidden">
                                {/* First image (default) */}
                                <img
                                    src={content.img.first}
                                    alt="img"
                                    className="h-full w-full object-cover rounded-xl transition-opacity duration-300 group-hover:opacity-0"
                                />
                                {/* Second image (hover) */}
                                <img
                                    src={content.img.second}
                                    alt="img-hover"
                                    className="h-full w-full object-cover rounded-xl absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            </div>

                            {/* Text below */}
                            <div className="mt-3 space-y-1">
                                <h1 className="text-lg font-medium">{content.label}</h1>
                                <span className="text-sm text-gray-400">{content.description}</span>
                            </div>
                        </div>
                    ))}
                </div>




                <div className='flex items-center justify-center mt-[4rem]'>
                    <button className='border-2 rounded-3xl py-3 px-6 cursor-pointer max-sm:w-full'>
                        Pick a plan that fits
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Entrepreneurs