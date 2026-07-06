// import React from 'react';
import { MdDelete } from "react-icons/md";
import { FaUser } from "react-icons/fa";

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
            {
                selectedPlayer.map((player, ind) => {
                    return <div key={ind} className="flex justify-between items-center p-6 border rounded-xl ">
                        <div className="flex items-center gap-4">
                            <img src={player.image}alt={player.playerName}className="w-20 h-auto rounded-xl" />
                            <div>
                                <h2 className="flex items-center font-semibold text-xl gap-2"><FaUser />{player.playerName}</h2>
                                <p>{player.playerType}</p>
                            </div>
                        </div>
                        <button className="text-red-500" onClick={()=>handleDeletePlayer(player)}><MdDelete /></button>
                    </div>
                })}
        </div >
    );
};

export default SelectedPlayers;