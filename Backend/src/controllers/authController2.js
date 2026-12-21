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
                    filteredArtist.push({name:artist.name,username:artist.username,avatar:artist.avatar});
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
        const getSketchArtists = await Customcard.find({category:params.style});

        const getPageSizeArtist = await Customcard.find({PageSize:params.pagesize});
        
        const getDaysArtist = await Customcard.find({DelivaryDays:{$lt:params.PreferDays}});

        let price = 0;
        
        if(params.Budget==="Under1000"){
            price = 1000;
        }else if(params.Budget==="Under2000"){
            price = 2000;
        }else if(params.Budget==="Under3000"){
            price = 3000;
        }else if(params.Budget==="Under5000"){
            price = 5000;
        }else if(params.Budget==="Under10000"){
            price = 10000;
        }else if(params.Budget==="Under500"){
            price = 500;
        }else{
            null
        }
        
        let getBudgetArtists = [];
        let AllConditionArtist = []; 
        
        if(price!==0){
            getBudgetArtists = await Customcard.find({price:{$lt:price}});
            AllConditionArtist = await Customcard.find({
                $and:[
                    {price:{$lt:price}},
                    {PageSize:params.pagesize},
                    {category:params.style},
                    {DelivaryDays:{$lt:params.PreferDays}},
                ]
            })
            

        }else{
            getBudgetArtists = await Customcard.find({});
            AllConditionArtist = await Customcard.find({
                $and:[
                    {PageSize:params.pagesize},
                    {category:params.style},
                    {DelivaryDays:{$lt:params.PreferDays}},
                ]
            })
        }
        
        //ready the response 
        res.status(200).json({
            success:true,
            message:"Found Users",
            ArtistAcPage:getPageSizeArtist,
            ArtistAcPrice:getBudgetArtists,
            ArtistAcStyle:getSketchArtists,
            ArtistAcPreferDay:getDaysArtist,
            ArtistAcAll:AllConditionArtist,
        })

    } catch (error) {
        console.log(error.message);
        res.status(500).json({message:"Server Side Error"});
    }
    

}