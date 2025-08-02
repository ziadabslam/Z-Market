import React from 'react';
import './Item.css';

export default function Item(props) {
    return (
        <div className="item-card">
            <img
                src={props.image}
                alt={props.name}
                className="item-image"
            />
            <div className="item-body">
                <h5 className="item-title">{props.name}</h5>
                <div className="item-price">
                    <span className="new-price">{props.new_price}</span>
                    <span className="old-price">{props.old_price}</span>
                </div>
            </div>
        </div>
    );
}
