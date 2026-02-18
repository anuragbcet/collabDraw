"use client"

import { useEffect, useRef, useState } from "react"


export default function canvas() {

    const [shape, setShape] = useState("");
    const canvasRef = useRef<HTMLCanvasElement>(null)

    function changeShape(value:string){
        setShape(value)
    }
    useEffect(() => {
        if (canvasRef.current) {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext("2d");

            if (!ctx) {
                return;
            }
            ctx.strokeStyle ='white';
            let startX = 0;
            let startY = 0;


            if (shape == "rectangle") {
                let clicked = false;
                canvas.addEventListener("mousedown", (e) => {
                    clicked = true;
                    startX = e.clientX;
                    startY = e.clientY
                })

                canvas.addEventListener("mouseup", (e) => {
                    clicked = false
                })

                canvas.addEventListener("mousemove", (e) => {
                    if (clicked) {
                        const width = e.clientX - startX;
                        const height = e.clientY - startY;
                        ctx.clearRect(0,0,canvas.width,canvas.height);
                        ctx.strokeRect(startX, startY, width, height);
                    }
                })
            }
            if (shape == "circle") {
                let clicked = false;
                canvas.addEventListener("mousedown", (e) => {
                    clicked = true;
                    startX = e.clientX;
                    startY = e.clientY
                });
                canvas.addEventListener("mouseup", (e) => {
                    clicked = false;
                })
                canvas.addEventListener("mousemove", (e) => {

                  if(clicked){
                      const endX = e.clientX;
                    const endY = e.clientY;
                    const centerX = (startX + endX) / 2;
                    const centerY = (startY + endY) / 2;

                    // 2. Calculate the distance (diameter) then halve it for radius
                    const distance = Math.sqrt(
                        Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2)
                    );
                    const radius = distance / 2;

                    // 3. Draw
                    // ctx.clearRect(0,0,canvas.width,canvas.height);
                    ctx.beginPath();
                    ctx.clearRect(0,0,canvas.width,canvas.height);
                    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
                    ctx.stroke();
                  }
                })

            }
        }

    }, [shape])

    return (
        <div>
            <canvas ref={canvasRef} className="bg-gray-900 text-white" height={500} width={1000}>

            </canvas>
            <div>
                <button className="bg-black rounded-4xl text-white border-2 p-2 pl-4 pr-4 ml-2 mr-2" onClick={() => {
                    changeShape("circle");
                }}>circle</button>
                <button className="bg-black rounded-4xl text-white border-2 p-2 pl-4 pr-4 ml-2 mr-2"  onClick={() => {
                   changeShape("rectangle");
                }}>rectancle</button>
            </div>
        </div>
    )
}