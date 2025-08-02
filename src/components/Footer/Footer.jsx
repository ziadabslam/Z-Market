import React from 'react'
import footer_logo from '../Assets/logo.png'
import instagram_icon from '../Assets/instagram_icon.png'
import pinterster_icon from '../Assets/pintester_icon.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'
import './Footer.css'
 
export default function Footer(props) {
    

    return (
        <>
        <div className="footer">
            <div className="footer-logo">
                <img src={footer_logo} alt="" />
                <p>Z-Market</p>
            </div>
            <ul className="footer-links">
                <li>Company</li>
                <li>Products</li>
                <li>Offices</li>
                <li>About</li>
                <li>Contact</li>

            </ul>
            <div className='footer-social-icon'>
                <div className='footer-icon-container'>
                    <img src={instagram_icon} alt="" />
                </div>
                <div className='footer-icon-container'>
                    <img src={pinterster_icon} alt="" />
                </div>
                <div className='footer-icon-container'>
                    <img src={whatsapp_icon} alt="" />
                </div>
            </div>
            <div className="footer-copywright">
                <hr />
                <p>Developed by Zeyad Abdelsalam</p>
            </div>
        </div>
            
        </>
    )
}
