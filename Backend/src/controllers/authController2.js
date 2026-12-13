
export const sendQueryResponse = (req,res)=>{
    try {
        const {Currency,Price,ListingType,Location,Availability,query} = req.query;
        console.log("Here is the data:- ",Currency," ",Price," ",ListingType," ",Location," ",Availability);

        
        res.status(200).json({Query:query});
        
    } catch (error) {
        res.status(500).json({maessage:"Server side error"});
    }
}