import React, { useContext } from 'react';
import { Shopcontext } from '../context/Shopcontext';
import dropdown_icon from '../components/Assets/dropdown_icon.png';
import './CSS/Shopcategory.css'
import Item from '../components/Item/Item';
export default function Shopcategory(props) {
  const { all_product } = useContext(Shopcontext);

  return (
    <>
      <div className="shop-category">
        <img className='shopcategory-banner' src={props.banner} alt="" />
      </div>

      <div className="shopcatagory-indexsort">
        <p>
          <span>1-12</span> out of 36 products
        </p>
        <div className="shopcategory-sort">
          sort by <img src={dropdown_icon} alt="" />
        </div>
      </div>

      <div className="shopcategory-products">
        
           { all_product.map((item,i)=>{
            if(props.category === item.category)
            {
                return <Item 
                        key={i}
                        id={item.id}
                        name={item.name}
                        image={item.image}
                        new_price={item.new_price}
                        old_price={item.old_price}/>
            }
            else{

                return null;
            }
           })}  
      </div>
    </>
  );
}



