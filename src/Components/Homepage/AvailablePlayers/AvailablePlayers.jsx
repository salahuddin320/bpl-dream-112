// import React from 'react';

import './AvailablePlayers.css'
import Card from './Card/Card';


const AvailablePlayers = ({ Players,setCoins,coins,selectedPlayer,setSelectedPlayer }) => {
    // console.log(Players);
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4">
            {
                Players.map((player, index) => {

                    return <Card player={player} setCoins={setCoins} coins={coins} key={index}selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer}></Card>
                })
            }
        </div>
    );
};

export default AvailablePlayers;