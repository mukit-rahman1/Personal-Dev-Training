import react from 'react'

export default function RightPopUp({handleClose, handleHome, handleNext}) {
    return (
        <div>
            <p>Right</p>
            <button onClick={handleClose}>X</button>
            <button onClick={handleHome}>Home</button>
            <button onClick={handleNext}>Next</button>  
        </div>
    )
}
