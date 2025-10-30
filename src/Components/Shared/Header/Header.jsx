import React, { useState, useEffect } from 'react';
import logo from '../../../assets/logo.svg';
import { FaSearch, FaTelegram } from "react-icons/fa";
import { CiMenuBurger } from 'react-icons/ci';
import { IoIosSwitch } from 'react-icons/io';
import { IoClose } from "react-icons/io5";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // top header height অনুযায়ী scrollY ঠিক করো (ধরা যাক top header height ~80px)
            if (window.scrollY > 80) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div
            className={`shadow-xl transition-all duration-300 bg-white ${isSticky
                ? 'fixed top-0 left-0 w-full z-50'
                : 'relative'
                }`}
        >
            <div className='flex items-center justify-between container mx-auto px-6 md:px-24 py-3'>
                {/* Logo */}
                <img className='w-28 md:w-36' src={logo} alt="Logo" />

                {/* Desktop Menu */}
                <div className='hidden lg:flex items-center gap-12'>
                    <div className='flex gap-8 text-gray-800 font-medium'>
                        <p>Home</p>
                        <p>Life Style</p>
                        <p>Features</p>
                        <p>Post Layout</p>
                        <p>Contact</p>
                    </div>
                    <div className='flex items-center gap-8'>
                        <div className='flex items-center justify-center gap-1 text-white py-1 px-3 bg-[#FB5875] rounded-md'>
                            <FaTelegram />
                            <p>Join now</p>
                        </div>
                        <div className='flex items-center gap-4 text-xl'>
                            <FaSearch />
                            <IoIosSwitch />
                            <CiMenuBurger />
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Icon */}
                <div
                    className='lg:hidden text-2xl cursor-pointer'
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <IoClose /> : <CiMenuBurger />}
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className='lg:hidden bg-white shadow-lg p-4 space-y-4 text-gray-800 font-medium'>
                    <p>Home</p>
                    <p>Life Style</p>
                    <p>Features</p>
                    <p>Post Layout</p>
                    <p>Contact</p>
                    <div className='flex items-center justify-start gap-2 text-white py-2 px-4 bg-[#FB5875] rounded-md w-fit'>
                        <FaTelegram />
                        <p>Join now</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Header;
