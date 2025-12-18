import React from 'react';
import Layout from '../../components/layout/Layout';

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
    },

    {
        img:"https://themewagon.github.io/keto/images/gallery7.jpg",
    },

    {
        img:"https://themewagon.github.io/keto/images/gallery8.jpg",
    },

    {
        img:"https://media.istockphoto.com/id/627892060/photo/hotel-room-suite-with-view.jpg?s=612x612&w=0&k=20&c=YBwxnGH3MkOLLpBKCvWAD8F__T-ypznRUJ_N13Zb1cU=",
    },

    {
        img:"https://img.freepik.com/free-photo/luxury-bedroom-suite-resort-high-rise-hotel-with-working-table_105762-1783.jpg?size=626&ext=jpg&ga=GA1.1.2008272138.1723507200&semt=ais_hybrid",
    }
]

const Gallarypage = () =>{
    return(
        <>
        <Layout>
        <h1 className="text-center text-4xl font-bold my-7 py-6 bg-black text-white">GALLARY</h1>
        <div className="container mt-10 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-2">
                {images.map((item,index)=>{
                    return(
                        <>
                        <div key={index} className="overflow-hidden">
                            <img src={item.img} alt="" className='w-full h-full hover:scale-125 hover:transition-all hover:duration-700 duration-700' />
                        </div>
                        </>
                    )
                })}
            </div>
        </div>
        </Layout>
        </>
    );
};

export default Gallarypage;