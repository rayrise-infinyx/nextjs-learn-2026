'use client'
export default function Error({error,reset}:{error:Error, reset: ()=>void}){
    return (
        <div>
            <h1> Error : {error.message}</h1>
            <button onClick={reset} className="bg-blue-400 p-2 text-center">
                Try Again
            </button>
        </div>
    )
}