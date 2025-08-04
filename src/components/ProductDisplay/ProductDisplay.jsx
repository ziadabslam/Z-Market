import React from 'react'
import star from '../Assets/star_icon.png'
import star_dull from '../Assets/star_dull_icon.png'
import './ProductDisplay.css'


export default function ProductDisplay(props) {
    const {product} = props;

    return (
        <>
        <div className= 'productdisplay'>
                <div className="productdisplay-left">
                    <div className='productdesplay-img'>
                        <img src={product.image} alt="" />


                    </div>

                 </div>
                 <div className="productdisplay-right">
                    <h1>{product.name}</h1>

                    <div className="productdisplay-star">
                        <img src={star} alt="" />
                        <img src={star} alt="" />
                        <img src={star} alt="" />
                        <img src={star} alt="" />
                        <img src={star_dull} alt="" />
                        <p>(125)</p>

                    </div>
                    <div className="productdisplay-right-prices">
                        <div className="productdisplay-right-old-prices">
                            ${product.old_price}

                        </div>
                         <div className="productdisplay-right-new-prices">
                            ${product.new_price}

                        </div>
                    </div>


                 </div>

                  <div className="productdisplay-right-decsription">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maiores, recusandae inventore. Fugiat, doloribus! Harum, aliquid maxime illum ullam officia eaque ipsum alias ipsa commodi possimus sint culpa, inventore perspiciatis quo animi sequi eum quasi magni.

                        </div>
                        <div className="productdisplay-right-size">
                           <h1>Select size</h1>
                           <div >
                                <div>S</div>
                                <div>M</div>
                                 <div>L</div>
                                 <div>XL</div>
                                <div>XXL</div>
                           </div>

                        </div>
                        <button>ADD TO CART</button>
                        <p className='productdisplay-right-category'><span>category : Women, T-shirt, Crop Top</span></p>
                        <p className='productdisplay-right-category'><span>Tags :Modern, Latest</span></p>



        </div>
            
        </>
    )
}
