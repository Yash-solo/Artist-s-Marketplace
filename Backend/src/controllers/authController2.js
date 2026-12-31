import { Artwork } from "../models/Artwork.model.js";
import { Customcard } from "../models/CustomArtCard.model.js";
import { User } from "../models/User.model.js";
import jwt from "jsonwebtoken";

const SECRET_KEY = "KeyisHaha";

export const sendQueryResponse = async(req,res)=>{
    try {
        const {Currency,Price,ListingType,Location,Availability,Category,query} = req.query;
        //artist filter by query
        let filtrdArtists = [];
        console.log("Here is the data:- ",Currency," ",Category," ",Price," ",ListingType," ",Location," ",Availability);
        
        //for Artwork filter
        const filter = {};
        const filteredArtist = [];
        //filter according currency
        if(Currency){
            filter.currency = {$regex:Currency};
        }
        //filter according listing Type
        if(ListingType){
            filter.listingType = {$regex:ListingType};
        }
        //filter according category
        if(Category){
            filter.category = {$regex:Category};
        }
        //filter according query /search
        if(query){
            filter.title = {$regex:query};

            filtrdArtists = await User.find({//filter user 
                $or:[
                    {name:{$regex:query}},
                    {username:{$regex:query}},
                ]
            });

            //filter artist just send essancial info
            if(filtrdArtists.length!==0){
                filtrdArtists.forEach((artist)=>{
                    filteredArtist.push({Id:artist._id,name:artist.name,username:artist.username,avatar:artist.avatar});
                })
            }
        }

        //handling price 
        if(Price==="Under 1000"){
            filter.price = {$lt:1000}
        }else if(Price==="Under 2000"){
            filter.price = {$lt:2000}
        }else if(Price==="Under 4000"){
            filter.price = {$lt:4000}
        }else if(Price==="Greater 4000"){
            filter.price = {$gt:3999}
        }else{
            null
        }

        //filter artwork
        const filtrdArt = await Artwork.find(filter)//filter artwork

        //returned array which will show just name of artwork and will render on screen
        const returnedArr = [];

        if(filtrdArt.length!==0){
            filtrdArt.forEach((art)=>{
                returnedArr.push(art.title);
            })   
        }
        
        //render response 
        res.status(200).json({
            success:true,
            Artworks:returnedArr,
            Artists:filteredArtist
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({maessage:"Server side error"});
    }
};

export const ArtDataByName = async(req,res)=>{
    const {ArtName} = req.query;
    
    console.log(ArtName);
    if(ArtName){

        //give artwork details
        const newART = await Artwork.find({
            $or:[
                {title:{$regex:ArtName}},
                {description:{$regex:ArtName}},
            ]
        });
    
        console.log(newART);

        res.status(200).json({
            success:true,
            artworks:newART,
        })
    }else{
        res.status(401).json({
            message:"No Artworks Found"
        })
    }
}

export const ArtistDataByName = async(req,res)=>{
    try {
        const {name,username} = req.query;

        if(name!==undefined && username!==undefined){
            // Get exect user data from the asking data
            const filterArtist = await User.findOne({
                $and:[
                    {name:{$regex:name}},
                    {username:{$regex:username}}
                ]
            })
            //send rate card
            const rateCard = await Customcard.find({id:filterArtist._id});

            //send artworks 
            const artworks = await Artwork.find({artist:filterArtist._id});


            //send safe response
            res.status(200).json({
                success:true,
                UserProfile:filterArtist,
                RateCardData:rateCard,
                Artworks:artworks,
            });

        }else{
            res.status(401).json({
                message:"Don't have much information"
            })
        }
    } catch (error) {
        res.status(500).json({message:"Server Side Error"});
    }
    
}

//handle Authentication of Filter Artists 
export const SuggestArtists = async(req,res)=>{
    try {
        //check login 
        const token = req.cookies.User_Token;
        if(!token){
            return res.status(401).json({message:"Please Login First"});
        };
        const decoded = jwt.verify(token,SECRET_KEY);
        if(!decoded){
            return res.status(401).json({message:"Unauthorized token"});
        }

        //get params and start filter artists
        const params = req.body;

        
        //get artists who prevfer making sketches 
        const GetArtistIdByStyle = await Customcard.find({category:params.style}).select("id");
        const StyleBasedArtist = GetArtistIdByStyle.map((cardId)=>cardId.id);
        const StyleArtists = await User.find({_id:{$in:StyleBasedArtist}});
        
        //get Artists who is Best in Budget

        const GetArtistInBudget = await Customcard.find({price:{$lt:Number(params.Budget)}}).select("id");
        const GetBudgetArtist = GetArtistInBudget.map((cardId)=>cardId.id);
        const BudgetArtists = await User.find({_id:{$in:GetBudgetArtist}});

        //get Artists who is workable in PageSize
        const GetArtistAccordingPagesize = await Customcard.find({PageSize:params.pagesize}).select("id");
        const GetArtistPageSize = GetArtistAccordingPagesize.map((cardId)=>cardId.id);
        const ArtistAcPage = await User.find({_id:{$in:GetArtistPageSize}});

        //get Artists who is providing art within preference day
        const GetArtistAccordingDelivaryDays = await Customcard.find({DelivaryDays:{$lt:params.PreferDays}});
        const GetArtistDelivaryDays = GetArtistAccordingDelivaryDays.map((cardId)=>cardId.id);
        const ArtistAcDeliveryDays = await User.find({_id:{$in:GetArtistDelivaryDays}}); 

        //get Artists according All conditions
        const GetArtistAccordingAll = await Customcard.find({DelivaryDays:{$lt:params.PreferDays}});
        const GetArtistAll = GetArtistAccordingAll.map((cardId)=>cardId.id);
        const ArtistAcAll = await User.find({_id:{$in:GetArtistAll}}); 

        //send data to frontend;
        res.status(200).json({
            success:true,
            StyleArtists:StyleArtists,
            BudgetArtist:BudgetArtists,
            ArtistAcPage:ArtistAcPage,
            ArtistAcDeliveryDays:ArtistAcDeliveryDays,
            ArtistAcAll: ArtistAcAll,
        })
        
        
        
    } catch (error) {
        console.log(error.message);
        res.status(500).json({message:"Server Side Error"});
    }
    

}


export const senderInfo = async(req,res)=>{
    try {
        const token = req.cookies.User_Token;

        if(!token){
            return res.status(401).json({message:"Please login first"});
        }

        const decode = jwt.verify(token,SECRET_KEY);
        if(!decode){
            return res.status(401).json({message:"Unauthorized token"})
        }
        const senderData = await User.findOne({_id:decode.id}).select(["avatar","name"])
        res.status(200).json({
            otherData:senderData,
            sender: decode.id,
            success:true,
        })
    } catch (error) {
        res.status(500).json({message:error.message})
    }
    
}
