import { useEffect, useRef } from "react"


export default function canvas(){

    const canvasRef = useRef(null)
    useEffect(()=>{

    },[canvasRef])

    return (
        <div>
            <canvas ref={canvasRef} className="bg-red-400" height={500} width={500}></canvas>
        </div>
    )
}