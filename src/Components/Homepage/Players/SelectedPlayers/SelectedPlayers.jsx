// import React from 'react';

import SelectedPlayerTaken from "./SelectedPlayertaken/SelectedPlayertaken";

const SelectedPlayers = ({ selectedPlayer, setSelectedPlayer, coins, setCoins }) => {
    // console.log(selectedPlayer);
    // function for delete button
    const handleDeletePlayer = (player)=>{
        // console.log(player);
        const filteredPlayers = selectedPlayer.filter((deletePlayer)=>{
            return deletePlayer.playerName !== player.playerName
        });
        console.log(filteredPlayers);
        setSelectedPlayer(filteredPlayers)
        setCoins(coins + player.price)
    }
    return (
        <div className="space-y-4 my-4">
            {selectedPlayer.length === 0 ? (
                <div className="flex flex-col justify-center items-center p-10">
                    <h2 className="text-2xl font-semibold">No player selected yet</h2>
                    <p>Go to available section and select the player</p>
                </div>): 
                (selectedPlayer.map((player, ind) => {
                    return <div>
                        <SelectedPlayerTaken key={ind} player={player} handleDeletePlayer = {handleDeletePlayer}></SelectedPlayerTaken>
                    </div>
                }))
                }
        </div >
    );
};

export default SelectedPlayers;