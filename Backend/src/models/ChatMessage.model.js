import mongoose from 'mongoose';

const chatSchema = new mongoose.Schema({
    receiver:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    Sender:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    isOffer:{
        type:Boolean,
        required:false,
    },
    message:{
        type:String,
        required:false,
    },
    images:[
        {
            name:String,
            URL:String,
        }
    ]
    
},{timestamps:true})

export const ChatMessage = mongoose.model("ChatMessage",chatSchema);
