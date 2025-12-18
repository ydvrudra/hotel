import React from 'react';
import { FaCcPaypal } from "react-icons/fa";
import { SiMastercard } from "react-icons/si";
import { FaCcVisa } from "react-icons/fa";
import { FaCcStripe } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaSquareTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";




const Footer = () =>{
    return(
        <>
        <div className="bg-black text-white my-10 px-2">
        <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 py-12 gap-5">
                <div className="space-y-2">
                    <h1 className="text-3xl font-medium">KETOSTAY</h1>
                    <p className="text-[15px] font-sans">Established in 1998, KetoStay Hotel is 
                    a boutique hotel in the heart of the Swiss Alps,
                     offering contemporary accommodation and unrivaled 
                     access to ski and hiking trails, immersing you in an idyllic 
                     setting against pristine skies in search of a truly serene experience.</p>

                     <div className="flex items-center gap-3 text-4xl">
                        <FaCcPaypal className='text-yellow-400'/>
                        <FaCcVisa className='text-pink-500'/>
                        <FaCcStripe/>
                        <SiMastercard className='text-blue-500'/>
                     </div>
                    </div>

                    <div className="space-y-2">
                        <h1 className="text-2xl font-semibold">Reach Out</h1>
                        <p className="text-[14px] cursor-pointer hover:text-amber-700">Email: keto123@gmail.com</p>
                        <p className="hover:text-amber-700 cursor-pointer">Tel: +234-564-234</p>
                        <p className="hover:text-amber-700 cursor-pointer">Fax: +348 434 434</p>
                        <p className="">Rue de Lausanne, 1202 Genève, Switzerland</p>
                        </div>   

                        <div className="space-y-3">
                            <h2 className="text-2xl font-medium">Sign up for newsletter</h2>
                            <input type="email" placeholder="Enter your email" className="w-full p-2 text-black"/>
                            <button className="px-5 py-2 bg-white text-red-600 font-medium hover:text-white
                             hover:bg-red-600 hover:duration-700 duration-700">Subscribe</button>
                             <div className="flex items-center gap-4">
                                <input type="checkbox" />
                                <p className="text-[14px]">I agree to the terms and conditions</p>
                             </div>

                             <div className="flex items-center gap-4 text-xl">
                                <h3 className="text-[13px]">Stay Connected:</h3>
                                <FaFacebook className='text-blue-600'/>
                                <FaSquareTwitter className='text-pink-500'/>
                                <FaInstagram className='text-red-600'/>
                                <FaYoutube className='text-green-600'/>
                             </div>
                        </div>          
                  </div>

                  <div className="w-full h-3"><hr/></div>

                  <div className="grid grid-cols-1 md:grid-cols-2 py-10">
                    <a href='#'>
                        <ul className='flex items-center gap-4 my-5 md:my-0'>
                            <li>PRIVACY</li>
                            <li>TERMS OF USE</li>
                            <li>POLICY</li>
                        </ul>
                    </a>
                    <p className="text-xs">© Copyright CozyStay WordPress Theme for Hotel Booking.</p>
                  </div>

        </div>
        </div>
        </>
    );
};

export default Footer;