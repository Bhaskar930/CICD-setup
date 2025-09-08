import {WebSocketServer} from "ws";
import { client } from "@repo/db/client";
const wss=new WebSocketServer({port:8080});

wss.on("connection",async(socket)=>{
   await client.user.create({
        data:{
          email:Math.random().toString(),
          password:Math.random().toString(),
        }
   })

  socket.send("Hi you are connected to the server")
  
  
})
