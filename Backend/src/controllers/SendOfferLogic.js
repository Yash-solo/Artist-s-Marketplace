import { ChatMessage } from "../models/ChatMessage.model.js";
import jwt from 'jsonwebtoken';
import { User } from "../models/User.model.js";

export const sendOfferLogic = async(req,res)=>{
    console.log("here is data:- ",req.body);

    const token = req.cookies.User_Token;
    if(!token)return res.status(401).json({message:"Unauthorized token"});
    const decoded = jwt.verify(token,process.env.SECRET_KEY);
    const userId = decoded.id;

    const SecondPersonID = await User.findOne({name:req.body.nextPersonName,username:req.body.nextPersonUsername}).select("_id");

    try {
        const newChat = new ChatMessage({
            receiver:SecondPersonID,
            Sender:userId,
            message:req.body.message,
            images:[{name:"Reference photo",URL:req.body.refImage}]
        })

        const savedChat = await newChat.save();
        
        
        res.status(200).json({success:true,message:"Offer sended successfully"});

    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Server side error "})
    }
}