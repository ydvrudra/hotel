import React from 'react';


const images = [
    {
        img:"https://themewagon.github.io/keto/images/gallery1.jpg"
    },

    {
        img:"https://themewagon.github.io/keto/images/gallery2.jpg"
    },

    {
        img:"https://themewagon.github.io/keto/images/gallery3.jpg"
    },

    {
        img:"https://themewagon.github.io/keto/images/gallery4.jpg"
    },

    {
        img:"https://themewagon.github.io/keto/images/gallery5.jpg"
    },

    {
        img:"https://themewagon.github.io/keto/images/gallery6.jpg"
    }
]

const Gallary = () =>{
    return(
        <>
        <div className="container mt-10 mx-auto">
            <h1 className="text-center text-4xl font-bold my-7">GALLARY</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-2">
                {images.map((item,index)=>{
                    return(
                        <>
                        <div className="overflow-hidden">
                            <img src={item.img} alt="" className='w-full h-full hover:scale-125 hover:transition-all hover:duration-700 duration-700' />
                        </div>
                        </>
                    )
                })}
            </div>
        </div>
        </>
    );
};

export default Gallary;