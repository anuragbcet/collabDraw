import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws) => {
  console.log("connected");

  ws.on("error", console.error);

ws.on('message', (data) => {
  const message = data.toString('utf8');
  const json = JSON.parse(message);
  console.log(json);
  if(json.value === "ping"){
    ws.send("pong");
  }else{
    ws.send("hi three");
  }
});

  ws.on("close", () => {
    console.log("disconnected");
  });
});
