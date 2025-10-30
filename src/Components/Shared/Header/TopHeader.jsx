import React from 'react';
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";




const TopHeader = () => {
    return (
        <div className='bg-linear-to-r from-[#5885FD] to-[#FE5672] py-1 text-white'>
            <div className='flex items-center justify-center lg:justify-between container mx-auto px-24'>
                <div className='flex items-center gap-6'>
                    <FaFacebook />
                    <FaInstagramSquare />
                    <FaTwitter />
                    <FaTelegram />

                </div>
                <div className='hidden lg:block'>
                    <div className='flex items-center gap-6'>
                        <a href="">About us</a>
                        <a href="">Contact us</a>
                        <a href="">Success story</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopHeader;