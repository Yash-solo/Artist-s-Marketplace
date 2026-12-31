import { connectDB } from "./database/db.js";
import mongoose from 'mongoose';
import { signIn, getMyprofile,changeUserData,CardInfo,userVerify, ArtworkSave, getRateCards, DeleteCard} from "./controllers/authController.js";
import { User } from "./models/User.model.js";
import {GetChatData,GetPreviousChat,UnsendChat,DeleteALLChats} from "./routes/UserChat.js"
import {sendOfferLogic} from "./controllers/SendOfferLogic.js"
import { app,server } from "./app.js";
import "dotenv/config"
import { DB_Name } from "./constant.js";
import { sendQueryResponse ,ArtDataByName, ArtistDataByName, SuggestArtists,senderInfo} from "./controllers/authController2.js";

connectDB()
.then((res)=>{
    console.log("Resolved!");
    //get post request on sign up page and store data in sign in /
    app.post("/signup",async(req,res)=>{
        const userData = req.body;
        
        const newuser = new User({
            ...userData.information,
            role:userData.Role
        })
        console.log("There is a user:- ",newuser);
        const savedUser = await newuser.save();

        console.log(savedUser);//saved user

        res.status(200).json({
            success:true,
            message:"Account created successsfully",
        })

    })

    //for signin
    app.post("/signin",signIn);

    //for getting profile 
    app.get("/Profile", getMyprofile);

    //for changing user data
    app.post("/changeData",changeUserData);

    //for saving artwork 
    app.post("/ArtworkSave",ArtworkSave);

    //for creating custom card;
    app.post("/RateCard",CardInfo);

    //verify the user
    app.post("/userVerify",userVerify);

    app.get("/GetSender",senderInfo);

    //send data of chats
    app.get("/GetChatDATA",GetChatData);
    
    //unsend a chat
    app.post("/UnsendChat",UnsendChat);

    //get previous chats of anyone
    app.post("/GetPreviousChat",GetPreviousChat)
    
    //get ratecard information
    app.post("/RateCardDetails",getRateCards);

    //delete the rate card
    app.post("/DeleteRateCard",DeleteCard);

    //Send response to query 
    app.get("/QueryRes",sendQueryResponse);

    //Send Artworks by name 
    app.get("/ArtDataByName",ArtDataByName);

    //send artist data by name;
    app.get("/ArtistDataByName",ArtistDataByName);

    //send offer to any artist
    app.post("/sendOffer",sendOfferLogic);

    //for deleting chats for all/everyone
    app.post("/DeleteChatALL",DeleteALLChats);

    //log out from the account 
    app.get("/Logout",(req,res)=>{
        res.clearCookie("User_Token",{
            httpOnly:true,
            sameSite:"lax",
            path:"/"
        })
        //send success response 
        res.status(200).json({message:"Log out successfully"})
    })

    //Suggest Different Artist based on filters 
    app.post("/SuggestArtist",SuggestArtists);
    
    //listen to port
    server.listen(process.env.PORT,()=>{
        console.log("App is listening at localhost:",process.env.PORT);
    })
    
}).catch((err)=>{
    console.log("Error came:- ",err.message);
})