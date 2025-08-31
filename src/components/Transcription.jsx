import React from 'react'

export default function Transcription(props) {
    const { textElement } = props

    return (
        <div className='p-4 sm:p-6 rounded-2xl shadow-md 
                        bg-gradient-to-r from-[#C5B0CD] via-[#934790] to-[#CC66DA] 
                        text-white font-medium text-lg sm:text-xl text-center'>
            {textElement}
        </div>
    )
}
