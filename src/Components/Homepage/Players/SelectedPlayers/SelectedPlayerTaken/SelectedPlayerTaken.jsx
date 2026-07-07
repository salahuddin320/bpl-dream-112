// import React from 'react';
import { MdDelete } from "react-icons/md";
import { FaUser } from "react-icons/fa";

const SelectedPlayerTaken = ({player,handleDeletePlayer}) => {
    return (
        <div className="flex justify-between items-center p-6 border rounded-xl ">
                                <div className="flex items-center gap-4">
                                    <img src={player.image}alt={player.playerName}className="w-20 h-auto rounded-xl" />
                                    <div>
                                        <h2 className="flex items-center font-semibold text-xl gap-2"><FaUser />{player.playerName}</h2>
                                        <p>{player.playerType}</p>
                                    </div>
                                </div>
                                <button className="text-red-500" onClick={()=>handleDeletePlayer(player)}><MdDelete /></button>
                            </div>
    );
};

export default SelectedPlayerTaken;