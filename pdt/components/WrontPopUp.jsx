import React from 'react'

export default function WrontPopUp({handleClose, handleHome, handleNext}) {
    return (
        <div>
            <p>Wrong</p>
            <button onClick={handleClose}>X</button>
            <button onClick={handleHome}>Home</button>
            <button onClick={handleNext}>Next</button>  
        </div>
    )
}