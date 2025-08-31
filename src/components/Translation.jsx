import React from 'react'
import { LANGUAGES } from '../utils/presets'

export default function Translation(props) {
    const { textElement, toLanguage, translating, setToLanguage, generateTranslation } = props
    return (
        <>
            {(textElement && !translating) && (
                <p className="p-3 mb-3 rounded-xl shadow-md bg-gradient-to-r from-[#C5B0CD] via-[#934790] to-[#CC66DA] text-white font-medium">
                    {textElement}
                </p>
            )}
            {!translating && (
                <div className="flex flex-col gap-2 mb-4">
                    <p className="text-xs sm:text-sm font-medium text-slate-600 mr-auto">
                        To language
                    </p>
                    <div className="flex items-stretch gap-2 sm:gap-4">
                        <select
                            value={toLanguage}
                            className="flex-1 outline-none w-full p-2 rounded-lg border border-[#C5B0CD] focus:ring-2 focus:ring-[#934790] duration-200"
                            onChange={(e) => setToLanguage(e.target.value)}
                        >
                            <option value={'Select language'}>Select language</option>
                            {Object.entries(LANGUAGES).map(([key, value]) => {
                                return (
                                    <option key={key} value={value}>
                                        {key}
                                    </option>
                                )
                            })}
                        </select>
                        <button
                            onClick={generateTranslation}
                            className="px-4 py-2 rounded-lg font-medium shadow-md 
                                       bg-gradient-to-r from-[#934790] to-[#CC66DA] 
                                       text-white hover:opacity-90 duration-200"
                        >
                            Translate
                        </button>
                    </div>
                </div>
            )}
        </>
    )
}
