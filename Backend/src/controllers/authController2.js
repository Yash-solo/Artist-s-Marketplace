import { Artwork } from "../models/Artwork.model.js";
import { User } from "../models/User.model.js";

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
    
            console.log(filtrdArtists);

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

        console.log(filter);

        const filtrdArt = await Artwork.find(filter)//filter artwork

        const returnedArr = [];

        if(filtrdArt.length!==0){
            filtrdArt.forEach((art)=>{
                returnedArr.push(art.title);
            })   
        }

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