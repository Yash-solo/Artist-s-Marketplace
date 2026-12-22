import mongoose from 'mongoose';

const cardSchema = new mongoose.Schema({
    id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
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
    price:{
        type:Number,
        required:true,
    },
    currency:{
        type:String,
        enum:["INR", "USD"],
        required:true,
    },
    category: { 
        type: String, 
        enum: ['Pencil Sketch', 'Charcoal', 'Water color', 'Oil Painting', 'Digital Art', 'Mandala'],
        required: true 
    },
})

export const Customcard = mongoose.model("CustomArtCard",cardSchema);