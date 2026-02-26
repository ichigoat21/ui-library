interface buttonProps {
    text : string,
    size :  "default" | "full",
    onClick? : () => void
}   

export function Button({text, onClick, size} : buttonProps){
    return <button 
    className={`bg-gulf-blue-600 ${size === "full" ? "w-full" : "" } px-4 py-2 rounded-md hover:bg-gulf-blue-500 inset outline-none`}
    onClick={onClick}>
        <p className="font-sans text-white">{text}</p>
    </button>
}