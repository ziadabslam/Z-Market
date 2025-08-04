import React, { useContext } from 'react';
import { Shopcontext } from '../context/Shopcontext';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import Open from '../components/Open/Open';
import ProductDisplay from '../components/ProductDisplay/ProductDisplay';


export default function Product(props) {

    const { all_product } = useContext(Shopcontext);
    const {productId} = useParams();
    const product = all_product.find((e)=>e.id === Number(productId));

    useEffect(() => {
     window.scrollTo(0, 0);
        }, []);
    

    return (
        <>

        <Open product={product}/>
        <ProductDisplay product={product}/>
            
        </>
    )
}
