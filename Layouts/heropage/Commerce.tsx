import React, { useEffect, useState } from 'react'

const Commerce = () => {
    const [index, setIndex] = useState(0)


    const linkedTextWB = [
        { label: 'Sell online and in person.', onClick: () => onlineButton()},
        { label: 'Sell localy and globaly.', onClick: () => localyButton()},
        { label: 'Sell direct and wholesale.', onClick: () => directButton()},
        { label: 'Sell on desktop and mobile.', onClick: () => desktopButton()},
    ]

    const commerceImg = [
        "/images/online1.png",
        "/images/online2.png",
        "/images/online3.png",
        "/images/locally1.webp",
        "/images/locally2.png",
        "/images/locally3.png",
        "/images/direct1.png",
        "/images/direct2.png",
        "/images/direct3.png",
        "/images/desktop1.png",
        "/images/desktop2.png",
        "/images/desktop3.png",
    ]


    useEffect(() => {
        const interval = setInterval(() => {
            setIndex(prev => (prev + 3) % commerceImg.length)
        }, 4000)

        return () => clearInterval(interval)
    }, [])

    const visibleImages = [
        commerceImg[index % commerceImg.length],
        commerceImg[(index + 1) % commerceImg.length],
        commerceImg[(index + 2) % commerceImg.length],
    ]

    const onlineButton = () => {
        setIndex(0)
    }
    const localyButton = () => {
        setIndex(3)
    }

    const directButton = () => {
        setIndex(6)
    }

    const desktopButton = () => {
        setIndex(9)
    }


    return (
        <section className='max-md:h-screen border-t-2 rounded-3xl'>
            <div className='max-w-7xl mx-auto'>
                <div className='mt-10 pt-10 w-full max-md:max-w-3/5 warap'>
                    <h1 className='text-6xl max-md:text-4xl '>The one commerce platform behind it all</h1>
                </div>
                <div className='pt-[4rem] gap-2'>
                    {linkedTextWB.map((text, i) => {
                        return (
                            // Add White text on correct index latter
                            <span key={i} onClick={text.onClick} className={`text-5xl cursor-pointer wrap max-lg:text-2xl text-gray-200/50 
                        hover:bg-gradient-to-r from-purple-300 via-pink-500 to-red-300 bg-clip-text hover:text-transparent`}>
                                {text.label}
                            </span>
                        )
                    })}
                </div>
                <div className='mt-[3rem] w-full h-96 max-lg:h-60 flex items-center justify-center gap-3 overflow-hidden'>
                    {visibleImages.map((src, i) => {
                        return (
                            <img key={i} src={src} className='h-full object-cover rounded-2xl transition-all duration-700 cursor-pointer' />
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default Commerce