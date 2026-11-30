import {v2 as cloudinary} from "cloudinary";
import fs from 'fs';
cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

const uploadOnCloudinary = async(localPath) =>{
    try {
        if(!localPath)return null;
        //upload a file
        const response = await cloudinary.uploader.upload("url",{
            resource_type:"auto" 
        })
        //uploaded successfully 
        return response
    } catch (error) {
        fs.unlinkSync(localPath);//remove the locally saved temp file as upload get failed
        return null;
    }
}
export {uploadOnCloudinary};