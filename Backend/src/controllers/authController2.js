import { Artwork } from "../models/Artwork.model.js";
import { User } from "../models/User.model.js";

export const sendQueryResponse = async(req,res)=>{
    try {
        const {Currency,Price,ListingType,Location,Availability,Category,query} = req.query;
        console.log("Here is the data:- ",Currency," ",Category," ",Price," ",ListingType," ",Location," ",Availability);

        //for Artwork filter
        const filter = {};

        if(Currency){
            filter.currency = {$regex:Currency};
        }
        if(ListingType){
            filter.listingType = {$regex:ListingType};
        }
        if(Category){
            filter.category = {$regex:Category};
        }
        if(query){
            filter.title = {$regex:query}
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
            filter.price = 0;
        }


        const filtrdArt = await Artwork.find(filter)
        
        const userFilter = {};
        
        if(query){
            userFilter.name = {$regex:query};
            userFilter.username={$regex:query}
        }
        //For Artists 
        const filtrdArtists = await User.find({
            $or:[
                {name:{$regex:query,$options:"i"}},
                {username:{$regex:query,$options:"i"}},
            ]
        });

        console.log(filtrdArtists);

        res.status(200).json({
            success:true,
            Artworks:filtrdArt,
            Artists:filtrdArtists
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({maessage:"Server side error"});
    }
}