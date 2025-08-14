import React from 'react'
import Nic from '../../assets/nic.png'
import './IdButton.css'

export default function IdButton({ onClick, display }) {
    return (
        <div style={{ display: display }}>
            <button onClick={onClick} className="id-button" >
                <span className="id-button-text">
                    <h4>Click</h4>
                </span>
                <img src={Nic} alt="Get ID" />
            </button>
        </div>
    )
}
