// import React from 'react';
import bannerImg from '../../../assets/banner-main.png'
import './Banner.css'

const Banner = () => {
    return (
        <div >
            <div className='flex justify-center items-center relative container mx-auto min-h-[60vh] md:min-h-[70vh] rounded-xl hero-card'>
                <div className='flex flex-col justify-center items-center absolute text-center md:gap-6'>
                    <div className='w-40 sm:w-52 md:w-64 lg:w-80'>
                        <img src={bannerImg} alt="" className="w-full h-auto object-contain" />
                    </div>
                    <h2 className='text-white font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight'>Assemble Your Ultimate Dream 11 Cricket Team</h2>
                    <p className='text-white font-medium text-base sm:text-lg md:text-xl lg:text-2xl'>Beyond Boundaries Beyond Limits</p>
                    <button className='bg-[#E7FE29] text-black font-semibold px-4 py-2 sm:px-6 sm:py-3 rounded-xl border-2 sm:border-4 border-[#131313] outline outline-2 outline-[#E7FE29] cursor-pointer hover:scale-105 transition'>Claim Free Credit</button>
                </div>
            </div>

        </div>
    );
};

export default Banner;