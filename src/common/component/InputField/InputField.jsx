import React from 'react'
import './InputField.css'

export default function InputField({ label, type, value, onChange, backgroundColor, borderColor }) {
    return (
        <div className="inputf-container">
            <input
                className='inputf-field'
                type={type}
                value={value}
                onChange={onChange}
                style={{ backgroundColor, borderColor }}
                placeholder=""
            />
            <label className='inputf-label' style={{ color: borderColor }}>{label}</label>
        </div>
    )
}

export function InputFieldReadOnly({ label, value, backgroundColor, textColor }) {
    return (
        <div className="inputf-container-readonly" style={{ backgroundColor }}>
            <label className='inputf-label-readonly'>{label}</label>
            <input
                className='inputf-field-readonly'
                type="text"
                value={value}
                readOnly
                style={{ color: textColor }}
            />
        </div>
    )
}
