import React, { useState, useEffect, useRef } from 'react'
import Transcription from './Transcription'
import Translation from './Translation'

export default function Information(props) {
    const { output, finished } = props
    const [tab, setTab] = useState('transcription')
    const [translation, setTranslation] = useState(null)
    const [toLanguage, setToLanguage] = useState('Select language')
    const [translating, setTranslating] = useState(null)
    console.log(output)

    const worker = useRef()

    useEffect(() => {
        if (!worker.current) {
            worker.current = new Worker(new URL('../utils/translate.worker.js', import.meta.url), {
                type: 'module'
            })
        }

        const onMessageReceived = async (e) => {
            switch (e.data.status) {
                case 'initiate':
                    console.log('DOWNLOADING')
                    break;
                case 'progress':
                    console.log('LOADING')
                    break;
                case 'update':
                    setTranslation(e.data.output)
                    console.log(e.data.output)
                    break;
                case 'complete':
                    setTranslating(false)
                    console.log("DONE")
                    break;
            }
        }

        worker.current.addEventListener('message', onMessageReceived)

        return () => worker.current.removeEventListener('message', onMessageReceived)
    })

    const textElement = tab === 'transcription' ? output.map(val => val.text) : translation || ''

    function handleCopy() {
        navigator.clipboard.writeText(textElement)
    }

    function handleDownload() {
        const element = document.createElement("a")
        const file = new Blob([textElement], { type: 'text/plain' })
        element.href = URL.createObjectURL(file)
        element.download = `Freescribe_${new Date().toString()}.txt`
        document.body.appendChild(element)
        element.click()
    }

    function generateTranslation() {
        if (translating || toLanguage === 'Select language') {
            return
        }

        setTranslating(true)

        worker.current.postMessage({
            text: output.map(val => val.text),
            src_lang: 'eng_Latn',
            tgt_lang: toLanguage
        })
    }

    return (
        <main className='flex-1 p-4 flex flex-col gap-3 text-center sm:gap-4 justify-center pb-20 max-w-prose w-full mx-auto'>
            {/* Heading with gradient text */}
            <h1 className='font-semibold text-4xl sm:text-5xl md:text-6xl whitespace-nowrap bg-gradient-to-r from-[#934790] via-[#CC66DA] to-[#C5B0CD] text-transparent bg-clip-text'>
                Your <span className='font-extrabold'>Transcription</span>
            </h1>

            {/* Tab buttons */}
            <div className='grid grid-cols-2 sm:mx-auto bg-[#C5B0CD]/30 rounded-xl overflow-hidden items-center p-1 border-2 border-[#934790]/40 shadow-md'>
                <button 
                    onClick={() => setTab('transcription')} 
                    className={
                        'px-4 py-2 rounded-lg font-medium transition ' + 
                        (tab === 'transcription' 
                            ? 'bg-gradient-to-r from-[#934790] to-[#CC66DA] text-white shadow' 
                            : 'text-[#934790] hover:text-[#CC66DA]')
                    }
                >
                    Transcription
                </button>
                <button 
                    onClick={() => setTab('translation')} 
                    className={
                        'px-4 py-2 rounded-lg font-medium transition ' + 
                        (tab === 'translation' 
                            ? 'bg-gradient-to-r from-[#934790] to-[#CC66DA] text-white shadow' 
                            : 'text-[#934790] hover:text-[#CC66DA]')
                    }
                >
                    Translation
                </button>
            </div>

            {/* Output section */}
            <div className='my-8 flex flex-col-reverse max-w-prose w-full mx-auto gap-4'>
                {(!finished || translating) && (
                    <div className='grid place-items-center text-[#934790]'>
                        <i className="fa-solid fa-spinner animate-spin"></i>
                    </div>
                )}
                {tab === 'transcription' ? (
                    <Transcription {...props} textElement={textElement} />
                ) : (
                    <Translation 
                        {...props} 
                        toLanguage={toLanguage} 
                        translating={translating} 
                        textElement={textElement} 
                        setTranslating={setTranslating} 
                        setTranslation={setTranslation} 
                        setToLanguage={setToLanguage} 
                        generateTranslation={generateTranslation} 
                    />
                )}
            </div>

            {/* Action buttons */}
            <div className='flex items-center gap-4 mx-auto'>
                <button 
                    onClick={handleCopy} 
                    title="Copy" 
                    className='bg-[#C5B0CD]/20 text-[#934790] hover:bg-[#CC66DA]/20 hover:text-[#CC66DA] px-3 py-2 rounded-lg shadow transition'
                >
                    <i className="fa-solid fa-copy"></i>
                </button>
                <button 
                    onClick={handleDownload} 
                    title="Download" 
                    className='bg-[#C5B0CD]/20 text-[#934790] hover:bg-[#CC66DA]/20 hover:text-[#CC66DA] px-3 py-2 rounded-lg shadow transition'
                >
                    <i className="fa-solid fa-download"></i>
                </button>
            </div>
        </main>
    )
}
