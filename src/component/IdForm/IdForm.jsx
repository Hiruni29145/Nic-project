import React, { useState, useEffect } from 'react'
import Image from '../../assets/card.png'
import './IdForm.css'
import InputField, { InputFieldReadOnly } from '../../common/component/InputField/InputField'
import Button, { RoundButton } from '../../common/component/Button/Button'
import lankaNic from 'lanka-nic'

export default function IdForm({ onClick, display }) {

    const [nicNo, setNicNo] = useState("200068501296"); // default NIC
    const [nic, setNic] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [gender, setGender] = useState("");

    function handleSubmit() {
        if (nicNo) {
            try {
                const info = lankaNic.getInfoFromNIC(nicNo);

                if (!info || !info.dateOfBirth || !info.gender) {
                    alert("Invalid NIC number or unsupported format.");
                    return;
                }

                const { dateOfBirth, gender } = info;

                const date = new Date(dateOfBirth);
                const formattedDate = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;

                setDateOfBirth(formattedDate);
                setGender(gender === 'male' ? 'Male' : 'Female');
                setNic(nicNo);

            } catch (err) {
                alert("Error processing NIC.");
                console.error("NIC error:", err);
            }
        } else {
            alert("Please enter a valid NIC number.");
        }
    }

    useEffect(() => {
        handleSubmit();
    }, []);

    return (
        <div style={{ display: display }}>
            <div className="idform-container">
                <div className="idform-card">
                    <img src={Image} alt="ID Card" />
                    <div className="idform-close">
                        <RoundButton
                            width="25px"
                            text="X"
                            textColor="#1cb917"
                            onClick={() => {
                                onClick();
                                setDateOfBirth("");
                                setGender("");
                                setNic("");
                                setNicNo("200068501296"); // reset default NIC
                            }}
                        />
                    </div>
                </div>
                <div className="idform-content">
                    <div className="idform-group">
                        <InputField
                            label="Enter NIC No"
                            type="text"
                            borderColor="#1cb917"
                            value={nicNo}
                            onChange={(e) => setNicNo(e.target.value)}
                        />
                    </div>
                    <div className="idform-group" style={{ marginBottom: '30px' }}>
                        <Button
                            onClick={handleSubmit}
                            text="Submit"
                            textColor="#fff"
                            backgroundColor="#007E00"
                            width="100%"
                        />
                    </div>
                    <div className="idform-group">
                        <InputFieldReadOnly
                            label="NIC No"
                            value={nic}
                            backgroundColor="#007E000F"
                            textColor="#1cb917"
                        />
                    </div>
                    <div className="idform-group">
                        <InputFieldReadOnly
                            label="Birthday"
                            value={dateOfBirth}
                            backgroundColor="#007E000F"
                            textColor="#1cb917"
                        />
                    </div>
                    <div className="idform-group">
                        <InputFieldReadOnly
                            label="Gender"
                            value={gender}
                            backgroundColor="#007E000F"
                            textColor="#1cb917"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
