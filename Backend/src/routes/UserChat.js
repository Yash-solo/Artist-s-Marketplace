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

export const GetPreviousChat = async(req,res)=>{
    try{
        const secondPerson = req.body[0];
        const token = req.cookies.User_Token;
        if(!token)return res.status(401).json({message:"Un authorized token"});

        const decoded = jwt.verify(token,SECRET_KEY);
        if(!decoded)return res.status(401).json({message:"Unauthorized token"});

        const PreviousUserChat = await ChatMessage.find({
            $or:[
                {
                    Sender:decoded.id,receiver:secondPerson
                },
                {
                    receiver:decoded.id,Sender:secondPerson
                },
            ]
        }).sort({createdAt:1}).select(["Sender","receiver","message","createdAt","images","isOffer"]);

        res.status(200).json({
            success:true,
            Previouschat:PreviousUserChat,
        })

    }catch(err){
        console.log(err);
        res.status(500).json({message:"Server side Error"});
    }
}

export const UnsendChat = async(req,res)=>{
    try {
        console.log(req.body);
        const deleteChat = await ChatMessage.deleteOne({
            $and:[
                {receiver:req.body.receiverId},
                {Sender:req.body.senderId},
                {message:req.body.message}
            ]
        })
        console.log(deleteChat.acknowledged);
        res.status(200).json({
            success:true,
            deleted:deleteChat.acknowledged,
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Server side error"})
    }
}

export const DeleteALLChats = async(req,res)=>{
    try {
        const token = req.cookies.User_Token;
        if(!token)return res.status(401).json({message:"Unauthorized token"});

        const decodedtoken = jwt.verify(token,process.env.SECRET_KEY);
        if(!decodedtoken) return res.status(401).json({message:"Unauthorized token"});

        const deleteAllChats = await ChatMessage.deleteMany({
            $or:[
                {Sender:req.body , receiver:decodedtoken.id},
                {Sender:decodedtoken.id , receiver:req.body}
            ]
        })
        
        if(deleteAllChats.acknowledged){
            res.status(200).json({
                success:true,
                message:"All chats deleted successfully !"
            })
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Server side error"});
    }
}