type Shape =
  | {
      type: "rect";
      x: number;
      y: number;
      width: number;
      height: number;
    }
  | {
      type: "circle";
      x: number;
      y: number;
      radius: number;
    };

export default function initDraw(canvas: HTMLCanvasElement, shape: string) {
  const ctx = canvas.getContext("2d");

  const existingShapes: Shape[] = [];

  if (!ctx) {
    return;
  }
  ctx.strokeStyle = "white";
  let startX = 0;
  let startY = 0;

  let clicked = false;
  canvas.addEventListener("mousedown", (e) => {
    clicked = true;
    startX = e.clientX;
    startY = e.clientY;
  });

  canvas.addEventListener("mouseup", (e) => {
    clicked = false;
    const width = e.clientX - startX;
    const height = e.clientY - startY;
    existingShapes.push({
        type:"rect",
        x:startX,
        y:startY,
        width:width,
        height:height
    })
  });

  canvas.addEventListener("mousemove", (e) => {
    if (clicked) {
      const width = e.clientX - startX;
      const height = e.clientY - startY;
      clearCanvas(canvas,ctx,existingShapes);
      ctx.strokeRect(startX, startY, width, height);
    }
  });
}

function clearCanvas(canvas:HTMLCanvasElement,ctx:CanvasRenderingContext2D,existingShapes:Shape[]){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    existingShapes.map((shape)=>{
        if(shape.type == "rect"){
            ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
        }
    })
}
