import React from 'react'

export default function Transcribing(props) {
    const { downloading } = props

    return (
        <div className='flex items-center flex-1 flex-col justify-center gap-10 md:gap-14 text-center pb-24 p-4'>
            <div className='flex flex-col gap-2 sm:gap-4'>
                <h1 className='font-semibold text-4xl sm:text-5xl md:text-6xl'>
                    <span className='bg-gradient-to-r from-[#934790] via-[#CC66DA] to-[#C5B0CD] bg-clip-text text-transparent font-bold'>
                        Transcribing
                    </span>
                </h1>
                <p className='text-[#934790] font-medium'>
                    {!downloading ? 'warming up cylinders' : 'core cylinders engaged'}
                </p>
            </div>

            <div className='flex flex-col gap-2 sm:gap-3 max-w-[400px] mx-auto w-full'>
                {[0, 1, 2].map(val => (
                    <div
                        key={val}
                        className={
                            'rounded-full h-2 sm:h-3 animate-pulse bg-gradient-to-r from-[#934790] via-[#CC66DA] to-[#C5B0CD] ' +
                            `loading${val}`
                        }
                    ></div>
                ))}
            </div>
        </div>
    )
}
