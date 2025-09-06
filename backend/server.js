
const express = require('express');
const http = require('http');
const {Server} = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server,{
  cors: {
    origin: "*",
  }
});

app.get("/",(req,res) => {
  res.send("Server is running");
});

io.on("connection",(socket) => {
  console.log("A user connected:",socket.id);
  
  socket.on("chat-message",(msg)=>{
    console.log("Message Received:",msg);

    io.emit("chat-message",`server says:${msg}`);
  })
  socket.on("draw",(data)=>{
    socket.broadcast.emit("draw",data);
  });
  socket.on("clear",()=>{
    io.emit("clear");
  })
  socket.on("disconnect", () => {
    console.log("User disconnected:",socket.id);
  });
});

const PORT = 3000;
server.listen(PORT,() => {
  console.log(`Server running on port:${PORT}`);
})