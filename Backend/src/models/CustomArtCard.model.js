import mongoose from 'mongoose';

const cardSchema = new mongoose.Schema({
    id:{
        type:String,
        required:true,
    },
    username:{
        type:String,
        required:true,
    },
    title:{
        type:String,
        required:true,
    },
    PageSize:{
        type:String,
        required:true,
    },
    DelivaryDays:{
        type:Number,
        required:true,
    },
    similar:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Artwork",
    },
    price:{
        type:Number,
        required:true,
    },
    currency:{
        type:String,
        enum:"IND" || "USD",
        required:true,
    }
})

export const Customcard = mongoose.model("CustomArtCard",cardSchema);