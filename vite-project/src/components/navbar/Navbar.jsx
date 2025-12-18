import React from 'react';
import Login from '../../pages/login/Login';
//import { Link } from 'react-router-dom';

const Navbar = () =>{
    return(
        <>
        {/* <div className="container mx-auto">
            <div className="flex items-center justify-between">
                <div className="">
                    <Link to = {'/'}>
                        <img src="https://themewagon.github.io/keto/images/logo.png" alt="" className="" />
                    </Link>
                </div>

                <div className="">
                    <ul className="flex items-center gap-2 sm:gap-10">
                        <li className="font-semibold hover:scale-110 duration-300 hover:text-blue-500 hover:border-b-2">
                            <Link to={'/'}>Home</Link>
                        </li>

                        <li className="font-semibold hover:scale-110 duration-300 hover:text-blue-500  hover:border-b-2">
                            <Link to={'/about'}>About</Link>
                        </li>

                        <li className="font-semibold  hover:scale-110 duration-300 hover:text-blue-500  hover:border-b-2">
                            <Link to={'/rooms'}>Our Room</Link>
                        </li>

                        <li className="font-semibold  hover:scale-110 duration-300 hover:text-blue-500  hover:border-b-2">
                            <Link to={'/gallarypage'}>Gallary</Link>
                        </li>

                        <li className="font-semibold  hover:scale-110 duration-300 hover:text-blue-500  hover:border-b-2">
                            <Link to={'/'}>Contact</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </div> */}

<nav class="bg-white border-gray-200 dark:bg-gray-900 shadow-lg  sticky z-10 top-0">
  <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
    <a href="/" class="flex items-center space-x-3 rtl:space-x-reverse">
        <img src="https://themewagon.github.io/keto/images/logo.png" class="h-8" alt="Flowbite Logo" />
    </a>
    <button data-collapse-toggle="navbar-default" type="button" class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-default" aria-expanded="false">
        <span class="sr-only">Open main menu</span>
        <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15"/>
        </svg>
    </button>
    <div class="hidden w-full md:block md:w-auto" id="navbar-default">
      <ul class="font-medium flex items-center flex-col  md:p-0 mt-4 border
       border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 
       rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800
        md:dark:bg-gray-900 dark:border-gray-700">
            
        <li className=' w-full md:w-10'>
          <a href="/" class="block py-2 px-3
           text-gray-900 rounded hover:bg-blue-700
            hover:text-white md:hover:bg-transparent 
            md:border-0 md:hover:text-blue-700 md:p-0
             dark:text-white md:dark:hover:text-blue-500
              dark:hover:bg-gray-700 dark:hover:text-white
               md:dark:hover:bg-transparent">Home</a>
        </li>
        <li className='w-full md:w-10'>
          <a href="/about" class="block py-2 px-3
           text-gray-900 rounded hover:bg-blue-700
            hover:text-white md:hover:bg-transparent
             md:border-0 md:hover:text-blue-700 md:p-0
              dark:text-white md:dark:hover:text-blue-500
               dark:hover:bg-gray-700 dark:hover:text-white
                md:dark:hover:bg-transparent">About</a>
        </li>
        <li className='w-full md:w-10'>
          <a href="/rooms" class="block py-2 px-3
           text-gray-900 rounded hover:bg-blue-700
            hover:text-white md:hover:bg-transparent
             md:border-0 md:hover:text-blue-700 md:p-0
              dark:text-white md:dark:hover:text-blue-500
               dark:hover:bg-gray-700 dark:hover:text-white 
               md:dark:hover:bg-transparent">Rooms</a>
        </li>
        <li className='w-full md:w-10'>
          <a href="/gallarypage" class="block py-2 px-3
           text-gray-900 rounded hover:bg-blue-700
            hover:text-white md:hover:bg-transparent
             md:border-0 md:hover:text-blue-700 md:p-0 
             dark:text-white md:dark:hover:text-blue-500
              dark:hover:bg-gray-700 dark:hover:text-white
               md:dark:hover:bg-transparent">Gallary</a>
        </li>
        <li className='w-full md:w-10'>
          <a href="/" class="block py-2 px-3
           text-gray-900 rounded hover:bg-blue-700
            hover:text-white md:hover:bg-transparent
             md:border-0 md:hover:text-blue-700 md:p-0
              dark:text-white md:dark:hover:text-blue-500
               dark:hover:bg-gray-700 dark:hover:text-white
                md:dark:hover:bg-transparent">Contact</a>
        </li>

        <div className="w-full">
       
<form class="max-w-md mx-auto hidden md:block">   
    <label for="default-search" class="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">Search</label>
    <div class="relative">
        <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
            </svg>
        </div>
        <input type="search" id="default-search"
         class="block w-full p-2 ps-10 text-sm
          text-gray-900 border border-gray-300
           rounded-lg bg-gray-50 focus:ring-blue-500
            focus:border-blue-500 dark:bg-gray-700
             dark:border-gray-600 dark:placeholder-gray-400
              dark:text-white dark:focus:ring-blue-500
               dark:focus:border-blue-500" placeholder="Search.." required />
        
    </div>
</form>

        </div>

       

  
  

  <div className="w-full md:w-20 my-3 text-center">
    <button onClick={()=>document.getElementById('my_modal_3').showModal()} className='bg-black px-4 py-2
     rounded-lg w-full text-white hover:bg-red-600 
     duration-700 '>Login</button>
     <Login/>
  </div>
      </ul>
    </div>
  </div>
</nav>
        </>
    );
};

export default Navbar;