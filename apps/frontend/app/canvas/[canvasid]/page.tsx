"use client"
import initDraw from "@/draw";
import { useEffect, useRef, useState } from "react"


export default function canvas() {

    const [shape, setShape] = useState("");
    const canvasRef = useRef<HTMLCanvasElement>(null)

    function changeShape(value: string) {
        setShape(value)
    }
    useEffect(() => {
        if (canvasRef.current) {
            const canvas = canvasRef.current;
            initDraw(canvas, shape)
        }
    }, [shape])

    return (
        <div>
            <canvas ref={canvasRef} className="bg-gray-900 text-white" height={1080} width={1250}>

            </canvas>
            <div>
                <button className="bg-black rounded-4xl text-white border-2 p-2 pl-4 pr-4 ml-2 mr-2" onClick={() => {
                    changeShape("circle");
                }}>circle</button>
                <button className="bg-black rounded-4xl text-white border-2 p-2 pl-4 pr-4 ml-2 mr-2" onClick={() => {
                    changeShape("rectangle");
                }}>rectancle</button>
            </div>
        </div>
    )
}