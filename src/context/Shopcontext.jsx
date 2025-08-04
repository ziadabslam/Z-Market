import React, { createContext } from 'react';
import all_product from '../components/Assets/all_product.js';

 
export const Shopcontext = createContext(null);

const Shopcontextprovider = (props) => {
    const contextValue = { all_product };

    return (
        <Shopcontext.Provider value={contextValue}>
            {props.children}
        </Shopcontext.Provider>
    );
};

export default Shopcontextprovider;
