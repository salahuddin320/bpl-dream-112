// import React from 'react';
import { useState } from "react";
import { FaUser } from "react-icons/fa";
import { IoFlagSharp } from "react-icons/io5";
import { toast } from "react-toastify";

const Card = ({ player, setCoins, coins, selectedPlayer, setSelectedPlayer }) => {


    const [isSelected, setIsSelected] = useState(false);
    
    const handleChoosePlayer = () => {
        
        let newCoins = (coins - player.price)
        if (newCoins >= 0){
            setCoins(newCoins);
        }else{
            toast.error("You have not enough balance");
            return
        }

        toast(`You are selected ${player.playerName}`);
        setIsSelected(true);
        setSelectedPlayer([...selectedPlayer, player])
        };

    return (
        <div>
            <div className="card bg-base-100 border-black p-6 shadow-sm sora">
                <figure>
                    <img
                        src={player.image}
                        alt="Player Name"
                        className="h-75 object-cover" />
                </figure>
                <div className="card-body px-0">
                    <h2 className="card-title">
                        <FaUser />
                        {player.playerName}
                    </h2>
                    <div className="flex justify-between items-center">
                        <div className="flex justify-center items-center gap-2">
                            <IoFlagSharp />
                            Bangladesh
                        </div>
                        <button className="btn bg-[#F3F3F3] rounded-xl">{player.playerType}</button>
                    </div>
                    <div className="divider"></div>
                    <p className="font-bold text-base">Rating:{player.rating}</p>
                    <div className="flex justify-between items-center">
                        <h3 className="text-base font-semibold">{player.battingType}</h3>
                        <h3 className="text-base font-semibold">{player.bowlingType}</h3>
                    </div>
                    <div className="card-actions justify-between items-center mt-4">
                        <h3 className="text-base font-semibold">Price:${player.price}</h3>
                        <button className="btn text-sm font-normal" 
                        onClick={handleChoosePlayer}
                        disabled={isSelected}
                        >
                            {isSelected ? "Selected" : "Choose Player"}
                        </button>
                    </div>
                </div>
            </div>


        </div>
    );
};

export default Card;