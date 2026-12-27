import { User } from "../models/User.model.js";
import jwt from 'jsonwebtoken';
import { Customcard } from "../models/CustomArtCard.model.js";
import {Artwork} from "../models/Artwork.model.js";

const SECRET_KEY = "KeyisHaha";

export const signIn = async(req,res)=>{
    const {Email,Password} = req.body;
    try{
        //get user from database
        const user = await User.findOne({email:Email});
        if(!user) return res.status(400).json({message:"User not found"});
    
        //compare password
        // const isMatch = await bcrypt.compare(Password,user.password);
        // if(!isMatch) return res.status(400).json({message:"Wrong password try again"});
    
        //Token banao (jisme user ki _id chhupi hogi)
        const token = jwt.sign({id: user._id},SECRET_KEY,{expiresIn:'7d'});
        //Browser mein httpOnly Cookie SET karna
        res.cookie("User_Token",token,{
            httpOnly:true,//not any js can touch it.
            sameSite:'lax',//localhost pr ports ke liye
            maxAge:1000*60*60*24*7// max age is 7 days
        })
    
        res.status(200).json({success:true,role:user.role});

    }catch(err){
        res.status(500).json({message:"Error message"});
    }
}

//get profile data from mongodb by token
export const getMyprofile = async(req,res)=>{
    try{

        //browser ki cookie's me se token nikalo
        const token = req.cookies.User_Token;

        if(!token){
            return res.status(401).json({
                message:"Please login first"
            })
        }

        // Token khol kar user ki ID nikalo
        const decoded = jwt.verify(token,SECRET_KEY);

        // Database se us ID ka poora data lao (password chhod kar)
        const user = await User.findById(decoded.id).select('-password');
        const artworkdata = await Artwork.find({artist:decoded.id}).select(['-artist','-__v','-updatedAt','-createdAt','-_id']);
        
        //frontend ko databhejna
        res.status(200).json({success:true,user,artworkdata})
    }catch(err){
        console.log(err.message);
        res.status(401).json({ message:"Invalid Token" })
    }
}
//change userData
export const changeUserData = async(req,res)=>{
    try{
        //update the user first
        console.log(req.body);
        const updateUser = await User.updateOne(
            { email: req.body.email },
            { $set: req.body },
            { runValidators: true } // Ensures schema rules are still checked
        );

        //send status if not found
        if (updateUser.matchedCount === 0) {
            return res.status(404).json({ message: "No user found" });
        }

        //send success response 
        return res.status(200).json({ 
            success:true,
            message: "User updated successfully" 
        });

    }catch(err){
        res.status(500).json({message:"Server side Error"});
    }
}
//save card info via form
export const CardInfo = async(req,res)=>{
    console.log(req.body);

    const token  = req.cookies.User_Token;
    if(!token)return req.status(401).json({message:"Please login first"});

    const newDecoded = jwt.verify(token,SECRET_KEY);
    if(!newDecoded) return res.status(401).json({message:"Token is invalid / unotherized token"});
    
    
    const cardDetail = new Customcard({
        id:newDecoded.id,
        title: req.body[0].title,
        category:req.body[0].category,
        PageSize: req.body[0].pageSize,
        currency: req.body[0].currency,
        DelivaryDays: req.body[0].delivaryDays,
        price: req.body[0].price,
    })
    const savedcard = await cardDetail.save();
    //save in db 
    res.status(200).json({
        success:true,
        message:"Card created successfully!",
    })
}
//create rate card
export const getRateCards=async(req,res)=>{
    try{
        const token = req.cookies.User_Token;
        if(!token){
            res.status(401).json({message:"Unauthorized Token"});
        }
        const decoded = jwt.verify(token,SECRET_KEY);
        if(!decoded){
            res.status(401).json({message:"Unauthorized Token"});
        }

        const getData = await Customcard.find({id:decoded.id}).select("-id");
        //send data
        res.status(200).json({
            success:true,
            cardData:getData,
        })

    }catch(err){
        res.status(500).json({message:err.message});
    }
}
//verify the user
export const userVerify = async(req,res)=>{
    try{
        const token = req.cookies.User_Token;//see cookies and verify the user ! 
        console.log("Haha herre is the token:- ",token)
        if (!token) {
            return res.status(401).json({ message: "Unauthorizzed Token" }); // <-- Yahan 'return' add karein
        }

        const decoded = jwt.verify(token, SECRET_KEY);
        if (!decoded) return res.status(401).json({ message: "Token is not valid" });

        return res.status(200).json({
            success: true,
            data: { cloudinary_name: process.env.CLOUDINARY_CLOUD_NAME },
            message: "User is verified!"
        });
    }catch(err){
        res.status(500).json({message:err.message});
    }
    
}

//for posting a new artwork
export const ArtworkSave = async(req,res)=>{
    const data = req.body[0];
    const token = req.cookies.User_Token;
    
    const decoded = jwt.verify(token,SECRET_KEY);

    try {
        //create artwork
        const artwork = new Artwork({
            artist : decoded.id,//ref of user
            title : data.Title,
            description : data.description,
            imageUrl : data.imgURL,
            proofUrl : data.provURL,
            category : data.category,
            size : data.size,
            listingType : data.listingType,
            price : data.isSold? data.price:0,
            Currency : data.Currency,
            isSold:(data.isSold!=="Yes"?false:true),
        })

        const savedArtwork = await artwork.save();//save artwork's data in collections.
        //send successfull message after saving artwork
        console.log(savedArtwork);
        
        res.status(200).json({
            success:true,
            message:"Posted Successfully!"
        })
    } catch (error) {
        console.log(error.message);
        res.status(500).json({message:"Server side error!"})
    }
}

//for deleting the rate card;
export const DeleteCard = async(req,res)=>{
    try{
        console.log(req.body);
        const token = req.cookies.User_Token;
        if(!token){
            res.status(401).json({message:"Unauthorized token"});
        }
        const decoded = jwt.verify(token,SECRET_KEY);

        const rateCardDel = await Customcard.deleteOne({title:req.body.title});
        
        res.status(200).json({
            success:true,
            message:"Your Rate card Deleted Successfully",
        })
    }catch(err){
        res.status(500).json({
            message:"Server Side Error",
        })
    }
}
