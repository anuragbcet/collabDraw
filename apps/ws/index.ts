import { WebSocketServer ,WebSocket} from "ws";
import jwt, { JwtPayload } from 'jsonwebtoken'
import { JWT_SECRET } from "./src/config.js";

const wss = new WebSocketServer({ port: 8080 });

interface User{
  ws: WebSocket,
  rooms:String[],
  userId:string
}

const users : User[] = [];

function checkUser(token:string):string | null{
  const decoded = jwt.verify(token,JWT_SECRET);
  if(typeof decoded === 'string'){
    return null;
  }
  if(!decoded || !(decoded as JwtPayload).userId){
    return null;
  }

  return (decoded as JwtPayload).userId;
}

wss.on("connection", (ws, request) => {
  const url = request.url;
  if(!url){
    return;
  }
  const queryParam = new URLSearchParams(url.split('?')[1]);
  const token = queryParam.get('token') || "";
  const userId = checkUser(token);
  if(!userId){
    ws.close();
    return;
  }
  users.push({
    userId,
    rooms:[],
    ws
  })
  ws.on('message',function message(){

  })
});
