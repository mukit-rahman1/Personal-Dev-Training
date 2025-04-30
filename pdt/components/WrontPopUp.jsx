import React from 'react'

export default function WrontPopUp({handleClose, handleHome, handleNext}) {
    return (
        <div className='Overlay'>
            <div className='PopUp'>
                <p>Wrong</p>
                
                <button onClick={handleClose} className='close'>X</button>
                <button onClick={handleHome} className='home'>Home</button>
                <button onClick={handleNext} className='next'>Next</button>  
            </div>
        </div>
    )
}