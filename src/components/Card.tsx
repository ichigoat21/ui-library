export function Card(){
    return <div className="w-80 h-72 shadow shadow-gray-400  flex flex-col justify-center items-center px-4 py-2 rounded-md space-y-2">
        <div className="w-full flex justify-between items-center">
            <p>Left </p>
            <p>Right</p>
        </div>
        <div className="flex justify-center items-center">
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptates aliquam quo magni accusamus totam at esse facilis magnam, corporis quia quae veniam cumque eos accusantium eligendi illo veritatis tempore modi.</p>
        </div>
        <div className="flex justify-between items-center w-full">
            <p>Left-B</p>
            <p>Right-B</p>
        </div>
    </div>
}