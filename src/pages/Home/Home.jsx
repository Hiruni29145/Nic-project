import React, { useState } from 'react'
import './Home.css'
import IdButton from '../../component/IdButton/IdButton'
import IdForm from '../../component/IdForm/IdForm';

export default function Home() {
    const [displayButton, setDisplayButton] = useState("block");
    const [displayForm, setDisplayForm] = useState("none");

    const handleClick = () => {
        if (displayButton === "block") {
            setDisplayForm("block");
            setDisplayButton("none");
        } else {
            setDisplayForm("none");
            setDisplayButton("block");
        }
    };

    return (
        <div className="home">
            <h1 className='homepage' style={{ display: displayButton }}>Check NIC Details</h1>
            <IdButton onClick={handleClick} display={displayButton} />
            <IdForm onClick={handleClick} display={displayForm} />
        </div>
    )
}
