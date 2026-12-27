import jwt from "jsonwebtoken";
import {ChatMessage} from "../models/ChatMessage.model.js"
import { User } from "../models/User.model.js";

const SECRET_KEY = "KeyisHaha";

export const GetChatData = async(req,res)=>{
    try {
        const token = req.cookies.User_Token;
        if(!token){
            res.status(401).json({message:"Please login first"});
        }
        const decoded = jwt.verify(token,SECRET_KEY);
        console.log(decoded.id);
        if(!decoded){
            res.status(401).json({message:"Unauthorized Token"});
        }

        const responseArrayofUser = [];

        const chatsAsReceiver = await ChatMessage.find({receiver:decoded.id}).select("Sender");
        
        const chatsAsSender = await ChatMessage.find({Sender:decoded.id}).select("receiver");
        
        //remove duplicate entries
        chatsAsReceiver.map((receiver)=>{
            if(!responseArrayofUser.includes(receiver.Sender.toString())){
                responseArrayofUser.push(receiver.Sender.toString());
            }
        });

        chatsAsSender.map((sender)=>{
            if(!responseArrayofUser.includes(sender.receiver.toString())){
                responseArrayofUser.push(sender.receiver.toString());
            }
        })

        const ChatUsers = await User.find({_id:{$in:responseArrayofUser}}).select(["_id","name","username","avatar"])

        res.status(200).json({
            success:true,
            ChatUsers:ChatUsers,
        })
        

    } catch (error) {
        console.log(error);
        res.status(500).json({message:error.message})
    }
}