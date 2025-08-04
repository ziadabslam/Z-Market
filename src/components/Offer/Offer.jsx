import React from 'react'
import exclusive_image from '../Assets/exclusive_image.png'
import './Offer.css'
export default function Offer(props) {
    

    return (
        <>
        <div className="offer">
            <div className="offer-left">
                <h1>Exclusive</h1>
                <h1>Offers for you</h1>
                <p>ONLY ON BEST SELLERS PRODUCTS.</p>
                <button>Check now</button>

            </div>
            <div className="offer-right">
                <img src={exclusive_image} alt="" />
            </div>
        </div>
            
        </>
    )
}
