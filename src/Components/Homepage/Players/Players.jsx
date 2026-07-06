// import React from 'react';

import { use, useState } from "react";
import AvailablePlayers from "../AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "./SelectedPlayers/SelectedPlayers";

const Players = ({playerPromise,setCoins,coins}) => {
    // console.log(playerPromise);
    const Players = use(playerPromise)
    // console.log(Player);
    const [selectedType, setSelectedType] = useState("available");
    // console.log(selectedType,"selectedType");

    // state declare for selected player

    const [selectedPlayer,setSelectedPlayer] = useState([])




    return (
        <div className="container mx-auto sora">
            <div className="flex justify-between items-center my-6">
                {selectedType === "available" ? <p className="text-3xl font-bold">Available Players</p> : <p className="text-3xl font-bold">Selected Player ({selectedPlayer.length}/{Players.length})</p>}
                <div>
                    {/* 1st button */}
                    <button 
                    onClick={() => setSelectedType("available")} 
                    className={`btn ${selectedType === "available" ? "bg-[#E7FE29]":""} rounded-l-xl rounded-r-none`}>Available</button>
                    {/* 2nd button */}
                    <button 
                    onClick={() => setSelectedType("selected")} 
                    className={`btn ${selectedType === "selected" ? "bg-[#E7FE29]":""} rounded-r-xl rounded-l-none`}>Selected ({selectedPlayer.length})</button>
                </div>
            </div>
            {selectedType === "available" ? <AvailablePlayers Players = {Players} setCoins={setCoins} coins={coins} selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer}></AvailablePlayers> : 
            <SelectedPlayers selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer} setCoins={setCoins} coins={coins}></SelectedPlayers>}
        </div>
    );
};

export default Players;