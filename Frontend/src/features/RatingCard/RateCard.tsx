import AddRateCard from "./AddRateCard";
import { useState, useEffect } from "react";
import InnerRateCard from "./InnerRateCard";
import { nanoid } from "nanoid";

interface rateCard {
    title: string,
    category: string,
    pageSize: string,
    delivaryDays: number,
    face: string,
    price: number,
    currency: string,
}

interface singleRateCard {
    DelivaryDays: number,
    PageSize: string,
    currency: string,
    price: number,
    title: string,
    category: string,
    __v?: number,
    _id?: string,
}
const RateCard = () => {
    const [isRateCard, setRateCard] = useState<boolean>(false);//for rate card
    const [newcardData, setCardData] = useState<singleRateCard[]>([{
        DelivaryDays: 0,
        PageSize: "A4",
        category: "",
        currency: "INR",
        price: 0,
        title: "",
    }]);

    const [card, setcard] = useState<rateCard>({//card details
        title: "",
        pageSize: "A4 (8.3 x 11.7 in)",
        delivaryDays: 0,
        category: "",
        face: "single face",
        price: 0,
        currency: "INR",
    })
    const handleCreateRateCard = async () => {

        setRateCard(!isRateCard);
        try {
            const response = await fetch("http://localhost:3000/RateCard", {
                headers: { "Content-Type": "application/json" },
                method: "POST",
                body: JSON.stringify([{
                    ...card
                }]),
                credentials: "include",
            })
            if (response) {
                const data = await response.json();
                if (data.success) {
                    alert("Card successfully created!");
                }
            }

        } catch (err) {
            console.log(err);
        }
    }
    const handleCardDetailsChanges = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const newCard = {
            ...card,
            [e.target.name]: e.target.value,
        }

        setcard(newCard)
    }
    const rateCardDiv = (
        <>
            <AddRateCard isRateCard={isRateCard} setRateCard={setRateCard} handleCreateRateCard={handleCreateRateCard} handleCardDetailsChanges={handleCardDetailsChanges} />
        </>
    )

    const EditRateCard = () => {
        setRateCard(!isRateCard);
    }

    useEffect(() => {
        async function getCardData() {
            const response = await fetch("http://localhost:3000/RateCardDetails", {
                method: "POST",
                credentials: "include",
            });
            if (response) {
                const data = await response.json();
                setCardData(data.cardData.reverse());
            }
        }
        getCardData();
    }, [card])

    const showCards = newcardData.map((card: singleRateCard) => {
        return <InnerRateCard key={nanoid()} title={card.title} category={card.category} DelivaryDays={card.DelivaryDays} PageSize={card.PageSize} currency={card.currency} price={card.price} />
    })

    return (
        <section className="mt-8 relative">
            <h2 className="text-lg font-bold text-stone-900 mb-3">
                📋 Custom Artworks Available in size.
            </h2>
            <button onClick={EditRateCard} className="absolute cursor-pointer top-0 right-0">
                <img className="h-5 w-5" src="/src/assets/edit.png" alt="" />
            </button>
            {isRateCard ? rateCardDiv : ""}
            <div className="grid grid-cols-1 overflow-x-auto sm:grid-cols-3 gap-4">
                {showCards}
            </div>
        </section>
    )
}

export default RateCard
