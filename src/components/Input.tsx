interface inputProps{
    placeholder : string,
    onChange? : ()=> void,
    size : "default" | "full"
}

export function Input({placeholder, onChange, size} : inputProps){
    return <input 
    className={`px-4 py-2 ${size === "full" ? "w-full" : ""}  outline-none rounded-md border border-gulf-blue-200 hover:border-gulf-blue-300 focus:border-gulf-blue-400`}
    placeholder={placeholder} 
    onChange={onChange} 
    />
}