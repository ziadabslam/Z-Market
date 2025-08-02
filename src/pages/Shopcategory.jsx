import React, { useContext } from 'react';
import { Shopcontext } from '../context/Shopcontext';
import dropdown_icon from '../components/Assets/dropdown_icon.png';
import Item from '../components/Item/Item';
import all_product from '../components/Assets/all_product';

export default function Shopcategory(props) {
  const { all_data } = useContext(Shopcontext);

  return (
    <>
      <div className="shop-category">
        <img src={props.banner} alt="" />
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
        {
          all_product
            .filter(item => item.category === props.category)
            .map((item, i) => (
              <Item
                key={i}
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            ))
        }
      </div>
    </>
  );
}



