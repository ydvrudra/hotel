import React from 'react';
import { IoIosStar } from "react-icons/io";
import { FaBed } from "react-icons/fa";
import { FaBath } from "react-icons/fa";
import { FaWifi } from "react-icons/fa";
import Layout from '../../components/layout/Layout';
import { GoPeople } from "react-icons/go";



const Rooms = () =>{
    return(
        <>
       <Layout>
       <div className="bg-gray-50 py-24">
        <div className="container mx-auto">
            <h3 className="text-yellow-300 font-bold text-center">____ OUR ROOMS ____</h3>
            <h1 className="text-3xl font-bold text-center">Explore Our<span className='text-3xl font-bold text-yellow-500'>ROOMS</span></h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5 mx-2">
                <div className="shadow-xl py-4">
                <div className="overflow-hidden ">
                <img src="https://themewagon.github.io/keto/images/room1.jpg" alt="" 
                className='w-[100%] h-[50%] transition-all hover:transition-transform 
                hover:scale-125 hover:duration-700 duration-700' />
                </div>

                <div className="flex justify-between items-center mx-4 mt-4">
                    <h2 className="text-xl font-bold">Junior Suit</h2>
                    <div className="flex items-center">
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                    </div>
                </div>

                <div className="flex items-center mx-4 mt-4 space-x-4">

                <div className="flex items-center gap-2">
                        <GoPeople className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">4 Guest</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaBed className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">3 Bed</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaBath className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">2 Bath</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaWifi className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">Wifi</h2>
                    </div>
                </div>

                <div className="mx-4 mt-5">
                    <p className="text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit.
                     Enim illo distinctio ducimus laborum quia sapiente eum error nobis et expedita.</p>
                </div>

                <div className="flex items-center justify-between mx-4 mt-4">
                    <button className="bg-yellow-500 hover:bg-yellow-600 px-4 py-1 text-white">VIEW DETAIL</button>
                    <button className="bg-black hover:bg-gray-600 px-4 py-1 text-white">BOOK NOW</button>

                </div>


                </div>
                <div className="shadow-lg py-4">
                <div className="overflow-hidden">
                <img src="https://themewagon.github.io/keto/images/room3.jpg" alt=""
                 className='w-[100%] h-[50%] transition-all hover:transition-transform 
                 hover:scale-125 hover:duration-700 duration-700'/>
                 </div>

                <div className="flex justify-between items-center mx-4 mt-4">
                    <h2 className="text-xl font-bold">Execute Suit</h2>
                    <div className="flex items-center">
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                    </div>
                </div>

                <div className="flex items-center mx-4 mt-4 space-x-4">

                <div className="flex items-center gap-2">
                        <GoPeople className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">4 Guest</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaBed className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">3 Bed</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaBath className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">2 Bath</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaWifi className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">Wifi</h2>
                    </div>
                </div>

                <div className="mx-4 mt-5">
                    <p className="text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit.
                     Enim illo distinctio ducimus laborum quia sapiente eum error nobis et expedita.</p>
                </div>

                <div className="flex items-center justify-between mx-4 mt-4">
                    <button className="bg-yellow-500 hover:bg-yellow-600 px-4 py-1 text-white">VIEW DETAIL</button>
                    <button className="bg-black hover:bg-gray-600 px-4 py-1 text-white">BOOK NOW</button>
                </div>
                </div>
                
              <div className="shadow-lg py-4">
                <div className="overflow-hidden">
                <img src="https://themewagon.github.io/keto/images/room6.jpg" alt=""
                 className='w-[100%] h-[50%] transition-all hover:transition-transform 
                 hover:scale-125 hover:duration-700 duration-700' />
                 </div>

                <div className="flex justify-between items-center mx-4 mt-4">
                    <h2 className="text-xl font-bold">Super Deluxe</h2>
                    <div className="flex items-center">
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                    </div>
                </div>

                <div className="flex items-center mx-4 mt-4 space-x-4">

                <div className="flex items-center gap-2">
                        <GoPeople className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">4 Guest</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaBed className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">3 Bed</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaBath className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">2 Bath</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaWifi className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">Wifi</h2>
                    </div>
                </div>

                <div className="mx-4 mt-5">
                    <p className="text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit.
                     Enim illo distinctio ducimus laborum quia sapiente eum error nobis et expedita.</p>
                </div>

                <div className="flex items-center justify-between mx-4 mt-4">
                    <button className="bg-yellow-500 hover:bg-yellow-600 px-4 py-1 text-white">VIEW DETAIL</button>
                    <button className="bg-black hover:bg-gray-600 px-4 py-1 text-white">BOOK NOW</button>

                </div>


                </div> 

                <div className="shadow-lg py-4">
                <div className="overflow-hidden">
                <img src="https://themewagon.github.io/keto/images/room2.jpg" alt=""
                 className='w-[100%] h-[50%] transition-all hover:transition-transform 
                 hover:scale-125 hover:duration-700 duration-700' />
                 </div>

                <div className="flex justify-between items-center mx-4 mt-4">
                    <h2 className="text-xl font-bold">Signature Room</h2>
                    <div className="flex items-center">
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                    </div>
                </div>

                <div className="flex items-center mx-4 mt-4 space-x-4">

                <div className="flex items-center gap-2">
                        <GoPeople className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">4 Guest</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaBed className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">3 Bed</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaBath className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">2 Bath</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaWifi className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">Wifi</h2>
                    </div>
                </div>

                <div className="mx-4 mt-5">
                    <p className="text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit.
                     Enim illo distinctio ducimus laborum quia sapiente eum error nobis et expedita.</p>
                </div>

                <div className="flex items-center justify-between mx-4 mt-4">
                    <button className="bg-yellow-500 hover:bg-yellow-600 px-4 py-1 text-white">VIEW DETAIL</button>
                    <button className="bg-black hover:bg-gray-600 px-4 py-1 text-white">BOOK NOW</button>

                </div>


                </div> 

                <div className="shadow-lg py-4">
                <div className="overflow-hidden">
                <img src="https://themewagon.github.io/keto/images/room4.jpg" alt=""
                 className='w-[100%] h-[50%] transition-all hover:transition-transform 
                 hover:scale-125 hover:duration-700 duration-700' />
                 </div>

                <div className="flex justify-between items-center mx-4 mt-4">
                    <h2 className="text-xl font-bold">Premium Room</h2>
                    <div className="flex items-center">
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                    </div>
                </div>

                <div className="flex items-center mx-4 mt-4 space-x-4">

                <div className="flex items-center gap-2">
                        <GoPeople className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">4 Guest</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaBed className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">3 Bed</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaBath className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">2 Bath</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaWifi className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">Wifi</h2>
                    </div>
                </div>

                <div className="mx-4 mt-5">
                    <p className="text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit.
                     Enim illo distinctio ducimus laborum quia sapiente eum error nobis et expedita.</p>
                </div>

                <div className="flex items-center justify-between mx-4 mt-4">
                    <button className="bg-yellow-500 hover:bg-yellow-600 px-4 py-1 text-white">VIEW DETAIL</button>
                    <button className="bg-black hover:bg-gray-600 px-4 py-1 text-white">BOOK NOW</button>

                </div>


                </div> 

                <div className="shadow-lg py-4">
                <div className="overflow-hidden">
                <img src="https://themewagon.github.io/keto/images/room5.jpg" alt=""
                 className='w-[100%] h-[50%] transition-all hover:transition-transform 
                 hover:scale-125 hover:duration-700 duration-700' />
                 </div>

                <div className="flex justify-between items-center mx-4 mt-4">
                    <h2 className="text-xl font-bold">Grand Deluxe Room</h2>
                    <div className="flex items-center">
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                        <IoIosStar className="text-yellow-300" />
                    </div>
                </div>

                <div className="flex items-center mx-4 mt-4 space-x-4">

                <div className="flex items-center gap-2">
                        <GoPeople className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">4 Guest</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaBed className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">3 Bed</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaBath className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">2 Bath</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaWifi className='text-yellow-300'/>
                        <h2 className="text-xs text-gray-500">Wifi</h2>
                    </div>
                </div>

                <div className="mx-4 mt-5">
                    <p className="text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit.
                     Enim illo distinctio ducimus laborum quia sapiente eum error nobis et expedita.</p>
                </div>

                <div className="flex items-center justify-between mx-4 mt-4">
                    <button className="bg-yellow-500 hover:bg-yellow-600 px-4 py-1 text-white">VIEW DETAIL</button>
                    <button className="bg-black hover:bg-gray-600 px-4 py-1 text-white">BOOK NOW</button>

                </div>


                </div> 
            </div>
        </div>
        </div>
       </Layout>
        </>
    );
};

export default Rooms;