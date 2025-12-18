import React from 'react';
import { Link } from 'react-router-dom';

const About = () =>{
    return(
        <>
        <div className="container mx-auto mt-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mx-2">
                <div className="w-96 text-white">
                    <h1 className="text-4xl font-bold">About Us</h1>
                    <p className="mt-5 text-purple-500 font-medium">The passage experienced a surge in popularity
                     during the 1960s when Letraset used it on their dry-transfer
                      sheets, and again during the 90s as desktop publishers bundled 
                      the text with their software. Today it's seen all around the web;
                       on templates, websites, and stock designs. Use our generator to
                        get your own, or read on for the authoritative history of lorem ipsum.</p>

                       <Link to={'/about'}>
                       <button 
                        className="mt-5 text-[16px]
                         text-white bg-black font-bold px-5 py-2
                          rounded-full hover:bg-red-500 duration-500">Read More</button>
                       </Link>
                </div>

                <div className="overflow-hidden">
                    <img src="https://themewagon.github.io/keto/images/about.png" alt="" className=" w-[100%] h-[100%] transition-all hover:transition-transform hover:scale-125 hover:duration-700 duration-700"/>
                </div>
            </div>
        </div>
        </>
    );
};

export default About;