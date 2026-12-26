import express from "express";
import cors from 'cors';
import cookieParser from 'cookie-parser';

import {Server} from "socket.io";
import http from "http";
import path from "path";

const app = express();//initializing express app
const server = http.createServer(app);//to get raw HTTP server object reference
const io = new Server(server,{
    cors: {
    origin: "http://localhost:5173", // set cross origin resource sharing 
    methods: ["GET", "POST"]
  }
});//create new socket io server instance

//see socket connection
io.on("connection",(socket)=>{
    console.log("Client connected");
    socket.on("/GetMessage",(msg)=>{
        console.log("We got a message:- ",msg);
        socket.emit("/SendMessage","We successfully got your message");
    })

    socket.on("/chatMessage",(data)=>{
        console.log("data me se id:- ",data.receiver);
        console.log("Data message is :- ",data.message);
        socket.emit("/chatMessage","query is - "+data.message);
    })
})


app.use(express.json());//to read son data 
app.use(cookieParser());//to adding cookies

//production grade cookies me credientials true  dena mendotary h . 
app.use(cors({
    origin: 'http://localhost:5173', // Tumhara Vite/React frontend URL
    credentials: true
}));
export {app,server}