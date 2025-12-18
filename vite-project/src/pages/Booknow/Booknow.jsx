import React, { useState } from 'react'; // Importing Modules
import Layout from '../../components/layout/Layout';
import { FaBed } from "react-icons/fa";
import { FaBath } from "react-icons/fa";
import { FaWifi } from "react-icons/fa";
//import { Link } from 'react-router-dom';
import { GoPeople } from "react-icons/go";
import { MdOutlinePool } from "react-icons/md";
import { FaBabyCarriage } from "react-icons/fa";
import { GiWashingMachine } from "react-icons/gi";
import { FaAirFreshener } from "react-icons/fa";
import { GiSlippers } from "react-icons/gi";
import { BsFillSafeFill } from "react-icons/bs";
import { FaTv } from "react-icons/fa";
import { GiTowel } from "react-icons/gi";
import { PiHairDryerDuotone } from "react-icons/pi";
import { BiSolidDrink } from "react-icons/bi";
import { RiArrowDropDownLine } from "react-icons/ri";
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';


const Booknow = () =>{

    const [rooms,setrooms] = useState(0);
    const [adult,setadult] = useState(0);
    const [Chlidren,setchlidren] = useState(0);
    const [msgprice,setmsgprice] = useState(false);
    const [msg,setmsg] = useState(0);
    const [isIncreased,setIsIncreased] = useState(false);
    const [open, setOpen] = React.useState(false);

    const basePrice = 399;

    const currentPrice = isIncreased ? basePrice + 12 : basePrice;

    const price = msgprice ? currentPrice+30 : currentPrice;


    const handleClick = () => {
        setIsIncreased(!isIncreased);
      };

      const handlemsgprice = () =>{
        setmsgprice(!msgprice);
      }

    const handleroominc = () =>{
        setrooms(rooms + 1);
    }
    const handleroomdec = () =>{
        setrooms(rooms - 1);
    }

    const handleadultinc = () =>{
        setadult(adult + 1);
    }
    const handleadultdec = () =>{
        setadult(adult - 1);
    }

    const handlechliInc = () =>{
        setchlidren(Chlidren + 1);
    }
    const handlechildec = () =>{
        setchlidren(Chlidren - 1);
    }

    const handlemsginc = () =>{
        setmsg(msg + 1);
    }
    const handlemsgdec = () =>{
        setmsg(msg - 1);
        }

    
    
    const handleOpen = () => {
        setOpen(!open);
      };
    return(
        <>
        <Layout>
            <div className="container my-10 mx-auto text-white bg-slate-400 p-4 rounded-md">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mx-2">
                    <div className="">
                    <h2 className="text-3xl font-normal">Junior Suit</h2>
                    <p className="text-gray-400 my-5">60m² / Great Mountain View / 4 Guests</p>

                    <div className="flex items-center mx-4 mt-4 space-x-4">
                <div className="flex items-center gap-2">
                        <GoPeople className='text-yellow-400 text-2xl'/>
                        <h2 className=" text-gray-500">4 Guest</h2>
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
                <p className="my-5 text-gray-700">Lorem ipsum dolor sit amet, 
                consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                 Aenean massa. Cum sociis natoque penatibus et magnis dis parturient
                  montes, nascetur ridiculus mus. </p>

                   <p className='text-gray-700'>Donec quam felis, ultricies nec, pellentesque
                   eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo,
                    fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
                     imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium.
                      Integer tincidunt. </p>

                      <h2 className="text-2xl mt-5 font-normal">Family-friendly Amenities</h2>

                      <div className="grid grid-cols-2 sm:grid-cols-3 my-4 gap-4">
                        <div className="flex items-center gap-4 bg-pink-100 rounded-md p-3">
                            <MdOutlinePool className='text-5xl text-red-500'/>
                            <h2 className="text-gray-700">Kids Swimming Pool</h2>
                        </div>

                        <div className="flex items-center gap-4  bg-pink-100 rounded-md p-3">
                            <FaBabyCarriage className='text-5xl text-green-500'/>
                            <h2 className="text-gray-700">Extra Beds/Baby Crib</h2>
                        </div>

                        <div className="flex items-center gap-4 bg-pink-100 rounded-md p-3">
                            <GiWashingMachine className='text-5xl text-blue-500'/>
                            <h2 className="text-gray-700">Washing Machine</h2>
                        </div>
                      </div>
                      <h2 className="text-2xl mt-5 font-normal">Rooms Amenities</h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 mt-5 space-y-4">
                        <div className="flex items-center gap-4 text-gray-700">
                            <FaAirFreshener className='text-3xl text-red-500'/>
                            <h2 className="">Air Conditioner</h2>
                        </div>

                        <div className="flex items-center gap-4 text-gray-700">
                            <FaWifi className='text-3xl text-blue-600'/>
                            <h2 className="">Free Wifi</h2>
                        </div>

                        <div className="flex items-center gap-4 text-gray-700">
                            <BsFillSafeFill className='text-3xl text-pink-500'/>
                            <h2 className="">Safe Box</h2>
                        </div>

                        <div className="flex items-center gap-4 text-gray-700">
                            <GiSlippers className='text-3xl text-green-500'/>
                            <h2 className="">Slipper</h2>
                        </div>

                        <div className="flex items-center gap-4 text-gray-700">
                            <FaTv className='text-3xl text-lime-400'/>
                            <h2 className="">Cable Tv</h2>
                        </div>

                        <div className="flex items-center gap-4 text-gray-700">
                            <GiTowel className='text-3xl text-yellow-400'/>
                            <h2 className="">Towels</h2>
                        </div>

                        <div className="flex items-center gap-4 text-gray-700">
                            <PiHairDryerDuotone className='text-3xl text-purple-500'/>
                            <h2 className="">Hair Dryer</h2>
                        </div>

                        <div className="flex items-center gap-4 text-gray-700">
                            <BiSolidDrink className='text-3xl text-cyan-400'/>
                            <h2 className="">Welcome Drinks</h2>
                        </div>

                        
                      </div>
                    </div>

                    <div className="form rounded-md container mx-auto py-10 h-[65em]">
                        <div className="flex justify-between items-center mx-10 my-10">
                            <h1 className="text-4xl">Reserve</h1>
                            <p className="">From<span className='font-semibold'>$399/</span>Night</p>
                        </div>

                        <div className="mx-10">
                            <label htmlFor="" className='font-normal'>Check In</label>
                            <input type="date" className='w-full my-4 text-red-500'/>

                            <label htmlFor="" className='font-normal'>Check Out</label>
                            <input type="date" className='w-full my-4 text-red-500'/>

                         <div className="relative">
                           <label htmlFor="" className='absolute z-20 top-2 left-2 text-black'>Rooms</label>
                             <Menu as="div" className="relative  text-left">
                               <div className=''>
                                 <MenuButton className="inline-flex w-full justify-end
                               gap-x-1.5  bg-white px-3 py-3 outline-none text-sm border-[0.6px] border-gray-600
                                 font-semibold text-gray-900 shadow-sm ring-1 ring-inset
                               ring-gray-300 hover:bg-gray-50">
                                      {rooms} Room
                                <ChevronDownIcon aria-hidden="true" className="-mr-1 h-5 w-5 text-gray-400" />
                                </MenuButton>
                                 </div>

    
                            <MenuItems
                               transition
                           className="absolute right-0 z-10 mt-2
                          w-56 origin-top-right rounded-md bg-white
                          shadow-lg ring-1 ring-black ring-opacity-5
                          transition focus:outline-none data-[closed]:scale-95
                         data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100
                         data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
                                >
                   <div className="py-1 flex">
                       <MenuItem>
                      <a
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 data-[focus]:bg-gray-100 data-[focus]:text-gray-900"
                        >
                      Rooms
                       </a>
                    </MenuItem>
                       <MenuItem>
           
                    <button onClick={handleroomdec} className='block px-4 py-2 text-xl text-gray-600 hover:bg-gray-100'>-</button>
                   </MenuItem>
                    <MenuItem>
                    <p className='px-4 py-2 text-xl hover:bg-gray-100 inline-block w-6 text-gray-600'>{rooms}</p>

                         </MenuItem>
                        <form action="#" method="">
                        <MenuItem>
                     <button onClick={handleroominc} type='' className='block px-4 ml-3 py-2 text-xl text-gray-600 hover:bg-gray-100'>+</button>
                      </MenuItem>
                      </form>
                        </div>
                    </MenuItems>
                          </Menu>
                                    </div>  

                         <div className="grid grid-cols-2 gap-4 mb-10">
                         <div className="relative mt-5">
                           <label htmlFor="" className='absolute z-20 top-2 left-2 text-black'>Adult</label>
                             <Menu as="div" className="relative  text-left">
                               <div className=''>
                                 <MenuButton className="inline-flex w-full justify-end
                               gap-x-1.5  bg-white px-3 py-3 outline-none text-sm border-[0.6px] border-gray-600
                                 font-semibold text-gray-900 shadow-sm ring-1 ring-inset
                               ring-gray-300 hover:bg-gray-50">
                                      {adult}
                                <ChevronDownIcon aria-hidden="true" className="-mr-1 h-5 w-5 text-gray-400" />
                                </MenuButton>
                                 </div>

    
                            <MenuItems
                            transition
                           className="absolute z-10 mt-2
                          w-full  origin-top-right rounded-md bg-white
                          shadow-lg ring-1 ring-black ring-opacity-5
                          transition focus:outline-none data-[closed]:scale-95
                         data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100
                         data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
                                >
                   <div className="py-1 flex">
                      
                    <MenuItem>
                    <button onClick={handleadultdec} className='block px-4 py-2 text-xl text-gray-600 hover:bg-gray-100'>-</button>
                   </MenuItem>
                    <MenuItem>
                    <p className='px-4 py-2 text-xl hover:bg-gray-100 text-gray-600 inline-block w-6'>{adult}</p>

                         </MenuItem>
                        <form action="#" method="">
                        <MenuItem>
                     <button onClick={handleadultinc} type='' className='block px-4 text-gray-600 ml-3 py-2 text-xl hover:bg-gray-100'>+</button>
                      </MenuItem>
                      </form>
                        </div>
                    </MenuItems>
                          </Menu>
                                    </div>  

                            <div className="relative mt-5">
                           <label htmlFor="" className='absolute z-20 top-2 left-2 text-black'>Chlidren</label>
                             <Menu as="div" className="relative  text-left">
                               <div className=''>
                                 <MenuButton className="inline-flex w-full justify-end
                               gap-x-1.5  bg-white px-3 py-3 outline-none text-sm border-[0.6px] border-gray-600
                                 font-semibold text-gray-900 shadow-sm ring-1 ring-inset
                               ring-gray-300 hover:bg-gray-50">
                                      {Chlidren}
                                <ChevronDownIcon aria-hidden="true" className="-mr-1 h-5 w-5 text-gray-400" />
                                </MenuButton>
                                 </div>

    
                            <MenuItems
                            transition
                           className="absolute z-10 mt-2
                          w-full  origin-top-right rounded-md bg-white
                          shadow-lg ring-1 ring-black ring-opacity-5
                          transition focus:outline-none data-[closed]:scale-95
                         data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100
                         data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
                                >
                   <div className="py-1 flex">
                      
                    <MenuItem>
                    <button onClick={handlechildec} className='block px-4 py-2 text-gray-600 text-xl hover:bg-gray-100'>-</button>
                   </MenuItem>
                    <MenuItem>
                    <p className='px-4 py-2 text-xl hover:bg-gray-100 inline-block w-6 text-gray-600'>{Chlidren}</p>

                         </MenuItem>
                        <form action="#" method="">
                        <MenuItem>
                     <button onClick={handlechliInc} type='' className='block px-4 text-gray-600 ml-3 py-2 text-xl hover:bg-gray-100'>+</button>
                      </MenuItem>
                      </form>
                        </div>
                    </MenuItems>
                          </Menu>
                         </div>    
                            </div>   

                            <div className="">

                                <h1 className="font-medium text-2xl mb-10">Extra Services</h1>

                              <div className="">
                              <div className="flex justify-between items-center">
                               <div className="flex items-center gap-2">
                                    <input onClick={handleClick} type="checkbox" className='cursor-pointer outline-none' />
                                    <h2 className="">Room Clean</h2>
                                </div>
                                <p className="text-sm">$12 / Night</p>

                               </div>
                                </div>  

                                <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2 mt-3">
                                    <input onClick={handlemsgprice} type="checkbox"   
                                    className='cursor-pointer outline-none ' />
                                    <h2 className="">Massage</h2>
                                </div>
                                <div className="flex items-center gap-3">
                                <p className="text-sm">$30 / Night</p>
                                

                     <div className="">
                                <div className="relative">
                             <Menu as="div" className="relative  text-left">
                               <div className=''>
                                 <MenuButton className="inline-flex w-full justify-end
                               gap-x-1.5  bg-white px-4 py-2 outline-none text-sm border-[0.6px] border-gray-600
                                 font-semibold text-gray-900 shadow-sm ring-1 ring-inset
                               ring-gray-300 hover:bg-gray-50">
                                      {msg}
                                <ChevronDownIcon aria-hidden="true" className="-mr-1 h-5 w-5 text-gray-400" />
                                </MenuButton>
                                 </div>    
                            <MenuItems
                               transition
                           className="absolute right-0 z-10 mt-2
                          w-40 origin-top-right rounded-md bg-white
                          shadow-lg ring-1 ring-black ring-opacity-5
                          transition focus:outline-none data-[closed]:scale-95
                         data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100
                         data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
                                >
                   <div className="py-1 flex">
                       
                       <MenuItem>
           
                    <button onClick={handlemsgdec} className='block px-4 py-2 text-xl text-gray-600 hover:bg-gray-100'>-</button>
                   </MenuItem>
                    <MenuItem>
                    <p className='px-4 py-2 text-xl hover:bg-gray-100 inline-block text-gray-600 w-6'>{msg}</p>

                         </MenuItem>
                        <form action="#" method="">
                        <MenuItem>
                     <button onClick={handlemsginc} type='' className='block px-4 ml-3 py-2 text-xl text-gray-600 hover:bg-gray-100'>+</button>
                      </MenuItem>
                      </form>
                        </div>
                    </MenuItems>
                          </Menu>
                                    </div>  
                                </div>
                                </div>
                                </div>
                                <div className="w-full my-10"><hr /></div>

                               <div className="">
                                 <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                        <h1 className="text-2xl font-medium">Total Cost</h1>
                                        <div className="dropdown relative">
                                  <button onClick={handleOpen}><RiArrowDropDownLine size={25}/></button>
                                   {open ? (
                              <div className=" absolute top-14 w-80">
                                <div className="flex items-center sm:justify-between space-x-10 sm:space-x-0 ">
                                <p className="font-medium">Total Base Price</p>
                                <p className="font-medium text-red-600">$399</p>
                              </div>
                           
                           <div className="flex items-center sm:justify-between mt-4 space-x-10 sm:space-x-0">
                           <p className="font-bold">Total</p>
                            <p className="font-bold text-red-600">${currentPrice}</p>
                           </div>
                              </div>
                             ) : null}
                               </div>  
                                    </div>
                                    <p className='font-medium text-red-600'>${currentPrice}</p>
                                </div>
                               </div>

                               <button className='mt-48 w-full bg-black text-white px-2 py-3 rounded-md hover:bg-red-600 duration-700'>Book Your Stay Now</button>
                              </div>
                                  </div>
                                </div>    
                             </div>
                          </div>
        </Layout>
        </>
    );
};

export default Booknow;