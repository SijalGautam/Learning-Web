import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";

function Quest({ question, details, storageKey, name }) {

    const [down, setDown] = useState(false)


    const {
        register,
        watch, 
        setValue
    } = useFormContext()

    const value = watch(name)
    

//save
    useEffect(
        () => { 
            if (value!== undefined && value!==null) {
                localStorage.setItem(storageKey, value)
            }
        }
        , [value, name, storageKey]
    )

    //load
    useEffect(
        () => { 
            const saved = localStorage.getItem(storageKey)
            if (saved !== null)
                setValue(name, saved, {shouldDirty: true})
        }
        , [name, setValue, storageKey]
    )

    return (
        <div className="w-full">
            <div
                className="my-1 p-3 py-4 w-full rounded-md bg-red-300 flex items-top cursor-pointer justify-between"
                onClick={() => setDown(prevDown => !prevDown)}
            >
                <div>
                    <div>
                        {question}
                    </div>
                    <div className="whitespace-pre-line">
                        {down && (
                            details
                        )}
                    </div>
                </div>
                <span> {down ? "🔼" : "🔽"} </span>
            </div>
            {down && (
                <div>
                    <textarea className="bg-orange-100 rounded-md min-w-full p-3 h-60"
                        {...register(name)}

                    />
                </div>
            )}
        </div>
    )
}

export default Quest