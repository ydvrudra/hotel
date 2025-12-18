import React from 'react';
import Herosection from '../../components/herosection/Herosection';
import Layout from '../../components/layout/Layout';
import About from '../../components/about/About';
import Ourroom from '../../components/ourRoom/Ourroom';
import Gallary from '../../components/gallary/Gallary';


const Home = () =>{
    return(
        <>
        <Layout>
            <Herosection />
            <About/>
            <Ourroom/>
            <Gallary/>
        </Layout>
        </>
    );
};
export default Home;