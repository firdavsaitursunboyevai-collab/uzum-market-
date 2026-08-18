import React from "react";
import { useState } from "react";
import "./ProductCard.css";
const ProductCard = ({name, price, image}) => {
    const [count, setCount] = useState(0);
    return (
        <div className="product-card">
            <img
            src={image}
            alt={name}
            className='product-card__image'
            />

           <div className='product-card__info'>
              <p className='product-card__price'>
                {price}
                </p>
            <h2>{name}</h2>

          
                <div className='p_c-counter'>
                    <span>{count}</span>
                    <button onClick={() => setCount(count + 1)}>+</button>
                    <button onClick={() => count > 0 && setCount(count - 1)}>-</button>
                </div>

           </div>
        </div>
    );
}
export default ProductCard