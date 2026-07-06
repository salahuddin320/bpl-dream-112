// import React from 'react';
import dollarImg from '../../../assets/dollar_1.png'
import headLogo from '../../../assets/logo.png'

const Navbar = ({coins}) => {
    return (
        <div className='container mx-auto'>
            <div className="flex justify-between navbar bg-base-100 shadow-sm">
                <div>
                    <a className="text-xl items-start" href='#'>
                        <img src={headLogo} alt="" />
                    </a>
                </div>
                <div className="flex gap-8">
                    <ul className='flex gap-4'>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Fixture</a></li>
                        <li><a href="#">Teams</a></li>
                        <li><a href="#">Schedules</a></li>
                    </ul>
                    <button className="flex justify-center items-center gap-2">
                        {coins} Coins
                        <img src={dollarImg} alt="" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;