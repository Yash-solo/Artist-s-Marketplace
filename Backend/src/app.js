import express from "express";
import cors from 'cors';
import cookieParser from 'cookie-parser';

import {Server} from "socket.io";
import http from "http";
import path from "path";
import { ChatMessage } from "./models/ChatMessage.model.js";

const app = express();//initializing express app
const server = http.createServer(app);//to get raw HTTP server object reference
const io = new Server(server,{
    cors: {
    origin: "http://localhost:5173", // set cross origin resource sharing 
    methods: ["GET", "POST"]
  }
});//create new socket io server instance

//see socket connection
const OnlineUser = new Map();
io.on("connection",async(socket)=>{
    console.log("Client connected");

    //to store user id with socket id of samer person
    socket.on("/register",async(userId)=>{
        OnlineUser.set(userId,socket.id)
    })

    //send or receive a chat.
    socket.on("/chatMessage",async(data)=>{

        const Message = new ChatMessage({
            receiver:data[0].receiver,
            Sender:data[0].sender,
            message:data[0].message,
        })

        const savedMessage = await Message.save();

        console.log("SavedMessage:- ",savedMessage);

        //checks if the user is online if yes then send data to A to B
        const receiverId = OnlineUser.get(data[0].receiver);
        if(receiverId){
            io.to(receiverId).emit("/chatMessage",{
                senderId:data[0].sender,
                receiverId:data[0].receiver,
                message:savedMessage.message
            })
        }
    })

    //if user send image with chat
    socket.on("/PicturewithMessage",async(data)=>{
        const Message = new ChatMessage({
            receiver:data[0].receiver,
            Sender:data[0].sender,
            message:data[0].message,
            images:data[0].images,
        })
        const savedMessage = await Message.save();
        const targetedUser = OnlineUser.get(data[0].receiver);
        
        if(targetedUser){
            io.to(targetedUser).emit("/PicturewithMessage",{
                senderId:data[0].sender,
                receiverId:data[0].receiver,
                message:savedMessage.message,
                sendedImages:savedMessage.images,
            })
        }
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