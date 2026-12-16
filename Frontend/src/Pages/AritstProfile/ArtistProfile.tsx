import { useState, useEffect, useMemo } from "react";

import BuyerProfile from "./BuyerProfile";
import SellerProfile from "./SellerProfile";

interface UserData {
    avatar: string,
    avgDeliveryDays: number,
    bio: string,
    city: string,
    completedOrdersCount?: number,
    createdAt?: string,
    email: string,
    isAvailableForCustom?: boolean,
    name: string,
    role: string,
    updatedAt?: string,
    username: string,
    __v?: number,
    _id?: string,
}
interface artdata {
    title: string,
    description: string,
    imageUrl: string,
    proofUrl: string,
    category: string,
    size: string,
    listingType: string,
    Currency: string,
    price: number,
    isSold: boolean,

}


export default function ArtistProfile() {
    //set user data
    const [artworks, setartworks] = useState<artdata[]>([{
        title: "",
        description: "",
        imageUrl: '',
        proofUrl: '',
        category: '',
        size: '',
        listingType: '',
        Currency: '',
        price: 0,
        isSold: false,
    }]);
    const [user, setuser] = useState<UserData>({
        avatar: "",
        avgDeliveryDays: 0,
        bio: "",
        city: "",
        email: "",
        name: "",
        role: "",
        username: ""
    });

    //get data from the profile
    useEffect(() => {
        const getData = async () => {
            const response = await fetch("http://localhost:3000/Profile", {
                method: "GET",
                credentials: "include",
            })
            if (response) {
                const data = await response.json();
                setuser(data.user);
                setartworks(data.artworkdata);
            }
        }
        getData();
    }, [])

    //create debounce function to send request after a specific delay
    function debounce<Args extends unknown[], Return>(
        fn: (...args: Args) => Return,
        delay: number
    ) {
        let timer: ReturnType<typeof setTimeout>;

        return (...args: Args): void => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                fn(...args);
            }, delay);
        };
    }

    //update data function that will run after a special delay 
    const updateData = async (udata: typeof user) => {

        try {
            //send new user data to server for changing 
            const response = await fetch("http://localhost:3000/changeData", {
                method: "POST",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify(udata)
            })
            if (response) {
                //get response after changing
                const data = await response.json();
                if (data.success) {
                    console.log(data.message);
                }
                return
            }
        } catch (err) {
            if (err instanceof Error) {
                console.log("Error came:- ", err.message);
            }

            console.log("error came:- ", err);
        }
    }
    // useMemo se 'debouncedUpdate' ko sirf ek baar banayein
    const newData = useMemo(() => debounce(updateData, 1000), []);

    //handle only input element and text area element and change the user first
    const handleEdit = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const newUser = {
            ...user,
            [e.target.name]: e.target.value
        }
        setuser(newUser)
        console.log("Debouncing checking right now");
        newData(newUser);
    }

    const handleDPEdit = async (e: React.ChangeEvent<HTMLInputElement>, file: string | Blob) => {
        try {
            //verify the user first
            const response = await fetch("http://localhost:3000/userVerify", {
                method: "POST",
                credentials: "include",//add token to verify 
            })
            if (response) {
                const data = await response.json();

                //run code if response is success
                if (data.success) {

                    //create formdata to upload to cloudinary with giving it's preset
                    const formdata = new FormData();
                    formdata.append("file", file);
                    formdata.append("upload_preset", "Artwork_Preset");
                    //upload to cloudinary and get url & set it . 
                    fetch(`https://api.cloudinary.com/v1_1/${data.data.cloudinary_name}/image/upload`, {
                        method: "POST",
                        body: formdata,
                    }).then(response => response.json()).then((data) => {
                        const newUser: UserData = {
                            ...user,
                            [e.target.name]: data.url
                        }
                        setuser(newUser)
                        //update the user . 
                        console.log(data.url);
                        newData(newUser);
                    });

                }
            }

        } catch (err) {
            if (err instanceof Error) {
                console.log("Error Came:- ", err.message);
            } else {
                console.log("Error Came:- ", err);
            }
        }
    }


    //deside what should I render according role ? 
    const renderProfile = (role: string, user: UserData, handleEdit: (id: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void) => {
        //render if artist or buyer or guest
        if (role === "artist") {
            return <SellerProfile user={user} handleDPEdit={handleDPEdit} artworks={artworks} handleEdit={handleEdit} />
        } else if (role === "buyer") {
            return <BuyerProfile user={user} handleDPEdit={handleDPEdit} handleEdit={handleEdit} />
        } else {
            return <>
                <div className="w-full h-screen flex items-center justify-center p-4">
                    <h1>No Profile for guests</h1>
                </div></>
        }
    }
    return (
        <>
            {
                //run render function and let fn deside what the user profile says
                user ? renderProfile(user.role, user, handleEdit) : ""
            }
        </>
    );
}