// import React from 'react';
// import bannerBg from '../../../assets/bg-shadow.png'
import bannerImg from '../../../assets/banner-main.png'
import './Practice.css'

const Practice = () => {
    return (
        <div>
            <div className='flex justify-center items-center relative container mx-auto min-h-[80vh] rounded-xl hero-card'>
                {/* <img className='absolute w-full h-full object-cover z-0' src={bannerBg} alt="" /> */}
                <div className='flex flex-col justify-center items-center absolute text-center gap-5'>
                    <div className='object-fill'>
                        <img src={bannerImg} alt="" />
                    </div>
                    <h2 className='text-white font-bold text-[2.5rem]'>Assemble Your Ultimate Dream 11 Cricket Team</h2>
                    <p className='text-white font-medium text-2xl'>Beyond Boundaries Beyond Limits</p>
                    <button className='bg-[#E7FE29] px-5 py-3.5 rounded-xl border-4 border-[#131313] outline-2 outline-[#E7FE29] cursor-pointer'>Claim Free Credit</button>
                </div>
            </div>
        </div>
    );
};

export default Practice;