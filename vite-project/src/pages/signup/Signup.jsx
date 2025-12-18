import React from 'react';
import { Link } from 'react-router-dom';
import Login from '../login/Login';
import { useForm } from "react-hook-form";

const Signup = () =>{

    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = data => console.log(data);

    return(
        <>
     <div className="text-white h-screen flex justify-center items-center">
    <div  className="w-[40em]">
     <div className="modal-box text-left bg-white text-black dark:bg-gray-700 dark:text-white">
    <form method="" onSubmit={handleSubmit(onSubmit)}>
      <Link to={'/'}  className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</Link>
    
    <h3 className="font-bold text-lg mb-6">Sign Up!</h3>

    <label htmlFor="" className='text-gray-600 dark:text-white' >Name</label><br/>
    <input  {...register("name", { required: true })}
     type="text" className='bg-gray-200
     px-2 py-1 outline-none border
     rounded-md text-black  mt-2 w-80
      placeholder-blue-400' 
      placeholder='Please Enter Your Name'/>
      <br/>
      {errors.name && <span className='text-xs text-red-600'>Name is required</span>}
      <br/>

    <label htmlFor="" className='text-gray-600 dark:text-white' >Email</label><br/>
    <input  {...register("email", { required: true })}
    type="email" className='bg-gray-200
     px-2 py-1 outline-none border
     rounded-md text-black  mt-2 w-80
      placeholder-blue-400' 
      placeholder='Please Enter Your Email'/>
      <br/>
      {errors.email && <span className='text-xs text-red-600'>Email is required</span>}
      <br/>

<label htmlFor="" className='text-gray-600 dark:text-white' >Password</label><br/>
    <input  {...register("password", { required: true })}
     type="password" className='bg-gray-200
     px-2 py-1 outline-none border-[1.2px] 
     rounded-md text-black mt-2 w-80
      placeholder-blue-400' 
      placeholder='Please Enter Your Email'/>
      <br/>
      {errors.password && <span className='text-xs text-red-600'>Password is required</span>}

      <div className="mt-5 flex items-center justify-between">
        <button 
        className='px-2 py-1
         bg-pink-600 text-white rounded-md hover:bg-pink-500 duration-700'>Signup</button>

         <div className="flex items-center gap-1">
         <p className="text-xs text-gray-500 dark:text-white">Already Have AN Account</p>

        <button onClick={()=>document.getElementById('my_modal_3').showModal()}
        className='text-blue-600 text-xs
          hover:border-b-[1px] hover:border-b-black
           dark:border-b-white'>Login</button>
           <Login/>
         </div>
      </div>
      </form>
  </div>
</div>
</div>
        </>
    );
};

export default Signup;