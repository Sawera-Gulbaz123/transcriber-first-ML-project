import React, { useRef, useEffect } from 'react'

export default function FileDisplay(props) {
    const { handleAudioReset, file, audioStream, handleFormSubmission } = props
    const audioRef = useRef()

    useEffect(() => {
        if (!file && !audioStream) { return }
        if (file) {
            console.log('HERE FILE', file)
            audioRef.current.src = URL.createObjectURL(file)
        } else {
            console.log('EHER AUDIO', audioStream)
            audioRef.current.src = URL.createObjectURL(audioStream)
        }
    }, [audioStream, file])


    return (
        <main className='flex-1 p-4 flex flex-col gap-3 text-center sm:gap-4 justify-center pb-20 w-full max-w-prose mx-auto'>
            {/* Heading with gradient */}
            <h1 className='font-semibold text-4xl sm:text-5xl md:text-6xl bg-gradient-to-r from-[#934790] via-[#CC66DA] to-[#C5B0CD] text-transparent bg-clip-text'>
                Your <span className='font-extrabold'>File</span>
            </h1>

            {/* File name card */}
            <div className='flex flex-col text-left my-4 bg-[#C5B0CD]/30 p-3 rounded-xl shadow-md'>
                <h3 className='font-semibold text-[#934790]'>Name</h3>
                <p className='truncate text-gray-700'>{file ? file?.name : 'Custom audio'}</p>
            </div>

            {/* Audio player */}
            <div className='flex flex-col mb-2'>
                <audio 
                    ref={audioRef} 
                    className='w-full rounded-lg border-2 border-[#CC66DA] shadow-sm'
                    controls
                >
                    Your browser does not support the audio element.
                </audio>
            </div>

            {/* Buttons */}
            <div className='flex items-center justify-between gap-4'>
                <button 
                    onClick={handleAudioReset} 
                    className='text-gray-500 hover:text-[#934790] duration-200 font-medium'
                >
                    Reset
                </button>
                <button 
                    onClick={handleFormSubmission} 
                    className='px-4 py-2 rounded-xl text-white font-medium flex items-center gap-2 shadow-md transition bg-gradient-to-r from-[#934790] to-[#CC66DA] hover:opacity-90'
                >
                    <p>Transcribe</p>
                    <i className="fa-solid fa-pen-nib"></i>
                </button>
            </div>
        </main>
    )
}
