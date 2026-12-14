import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom";
import InnerRateCard from "../../features/RatingCard/InnerRateCard";

interface propsData {
    name: string,
    username: string,
    setProfileshow: (val: boolean) => void
}
interface userData {
    avatar?: string,
    avgDeliveryDays?: number,
    bio?: string,
    city?: string,
    completedOrdersCount?: number,
    createdAt?: string,
    email?: string,
    isAvailableForCustom?: boolean,
    name?: string,
    role?: string,
    updatedAt?: string,
    username?: string,
    __v?: number,
    _id?: string,
}
interface singleRateCard {
    DelivaryDays: number,
    PageSize: string,
    currency: string,
    price: number,
    title: string,
    __v?: number,
    _id?: string,
}
const ShowProfile = (props: propsData) => {
    const [userSearchParams] = useSearchParams();

    const [user, setuser] = useState<userData>({});
    const [rateCard, setRateCard] = useState<singleRateCard[]>([]);

    useEffect(() => {
        userSearchParams.set("name", props.name);
        userSearchParams.set("username", props.username);

        async function getArtProfileData() {
            try {
                //send data via query paramiters
                const response = await fetch(`http://localhost:3000/ArtistDataByName?${userSearchParams}`);

                if (response.ok) {
                    const data = await response.json();
                    if (data.success) {
                        const newUserData = data.UserProfile;
                        const rateCardData = data.RateCardData;

                        setRateCard(rateCardData);
                        setuser(newUserData);
                    }

                }
            } catch (err) {
                if (err instanceof Error) {
                    console.log(err.message);
                } else {
                    console.log(err);
                }
            }
        }
        getArtProfileData();

    }, [userSearchParams, props.name, props.username]);

    const RateCards = rateCard.map((card) => {
        return <InnerRateCard DelivaryDays={card.DelivaryDays} title={card.title} price={card.price} currency={card.currency} PageSize={card.PageSize} />
    })

    const handleClick = () => {
        props.setProfileshow(false);
    }
    return (
        <div className="w-full md:px-25 h-full p-3 font-['Mozilla_Headline',sans-serif] flex flex-col gap-2 bg-white fixed z-1000 top-0 left-0">
            <div className="flex gap-2 p-2 border-b border-b-[#ddd]">
                <button onClick={handleClick} className="bg-white ">
                    <img className="h-7 cursor-pointer w-7 md:top-5 md:left-10" src="/src/assets/back.png" alt="Go back" />
                </button>
                <h1 className="text-2xl">{user.username}</h1>
                <h2>{user.role}</h2>
            </div>

            <div className="py-2 flex flex-col gap-4">
                {/* Image and Small detail */}
                <div className="grid grid-cols-2 gap-5">
                    <img className="rounded-[50%] h-35 w-35 border-2 border-[#ff0842] object-cover" src={user.avatar} alt="Profile picture" />
                    <div className="flex flex-col gap-2 items-center justify-center text-center">
                        <ul className="flex items-center px-2 p-1 justify-around gap-4 w-full rounded-2xl bg-amber-200">
                            <li className="text-sm">Order completed</li>
                            <li className="text-sm">{user.completedOrdersCount}</li>
                        </ul>
                        <ul className="flex items-center px-2 p-1 justify-around gap-4 w-full rounded-2xl bg-blue-200">
                            <li className="text-sm">Available custom</li>
                            <li className="text-sm">{user.isAvailableForCustom ? "Yes" : "No"}</li>
                        </ul>
                        <ul className="flex items-center px-1 p-1 justify-around gap-4 w-full rounded-2xl bg-red-200">
                            <li className="text-sm">Average Delivary</li>
                            <li className="text-sm">{user.avgDeliveryDays} days</li>
                        </ul>
                    </div>
                </div>

                {/* Small Details */}
                <div className="flex flex-col gap-2">
                    <h1 className="text-xl">{user.name}</h1>
                    <h3 className="text-[17px]">{user.bio}</h3>
                    <h3 className="text-[17px]">Location - {user.city}</h3>
                </div>

                {/* Render Art Cards */}
                <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
                    {RateCards}
                </div>

            </div>
        </div>
    )
}

export default ShowProfile
