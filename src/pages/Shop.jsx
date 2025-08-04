import React from 'react'
import Hero from '../components/Hero/Hero'
import Popular from '../components/Popular/Popular'
import Newcollection from '../components/Newcollection/Newcollection'
import Newsletter from '../components/Newsletter/Newsletter'
import Footer from '../components/Footer/Footer'
import Offer from '../components/Offer/Offer'

export default function Shop(props) {
    

    return (
        <>
        <Hero/>
        <Popular/>
        <Offer/>
        <Newcollection/>
         <Newsletter/>
         
        </>
    )
}
