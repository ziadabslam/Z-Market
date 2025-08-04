import React from 'react'
import './Open.css'
import open_arrow from '../Assets/breadcrum_arrow.png'

export default function Open(props) {
    
    const product = {props}

    return (
        <>
        <div className="open">
            SHOP <img src={open_arrow} alt="" /> {product.category} <img src={open_arrow} alt="" /> {product.name}

        </div>

            
        </>
    )
}
