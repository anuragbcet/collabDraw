import { WebSocketServer } from "ws";
import jwt, { JwtPayload } from 'jsonwebtoken'
import { JWT_SECRET } from "./src/config.js";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws, request) => {
  console.log("connected");
  const url = request.url;
  if(!url){
    return;
  }
  const queryParam = new URLSearchParams(url.split('?')[1]);
  const token = queryParam.get('token') || "";
  
  const decoded = jwt.verify(token,JWT_SECRET);
  if(!decoded || !(decoded as JwtPayload).userId){
    ws.close();
    return;
  }

  ws.on("message", (data) => {
    const message = data.toString("utf8");
    const json = JSON.parse(message);
    if (json.value === "ping") {
      ws.send("pong");
    } else {
      ws.send("hi three");
    }
  });

  ws.on("close", () => {
    console.log("disconnected");
  });
});
