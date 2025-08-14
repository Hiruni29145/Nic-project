import React from 'react'
import './Button.css'

export default function Button({ onClick, text, textColor, backgroundColor, width }) {
    return (
        <div>
            <button className='c-button' onClick={onClick} style={{ color: textColor, backgroundColor: backgroundColor, width: width }}>{text}</button>
        </div>
    )
}

export function RoundButton({ onClick, text, textColor, backgroundColor, width }) {
    return (
        <div>
            <button className='button-round' onClick={onClick} style={{ color: textColor, backgroundColor: backgroundColor, width: width, height: width }}>{text}</button>
        </div>
    )
}
