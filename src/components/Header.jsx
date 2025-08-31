import React from 'react'

export default function Header() {
    return (
        <header className='flex items-center justify-between p-4 shadow-md bg-gradient-to-r from-[#C5B0CD] to-[#CC66DA]'>
            {/* Logo */}
            <a href="/" className="text-2xl font-bold tracking-wide text-[#be62e2]">
                <span className='text-[#7c2c7a]'>Mini</span>Transcriber
            </a>

            {/* Navigation */}
            <div className='flex items-center gap-6'>
                <a 
                    href="https://bmc.link/smoljames" 
                    target='_blank' 
                    rel="noreferrer"
                    className='text-white hover:text-[#C5B0CD] transition'
                >
                    Donate
                </a>

                <a 
                    href="/" 
                    className='flex items-center gap-2 bg-white hover:bg-[#C5B0CD] text-[#934790] px-4 py-2 rounded-xl shadow-md transition'
                >
                    <p>New</p>
                    <i className="fa-solid fa-plus"></i>
                </a>
            </div>
        </header>
    )
}
