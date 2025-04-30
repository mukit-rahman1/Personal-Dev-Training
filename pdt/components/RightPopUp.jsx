import react from 'react'

export default function RightPopUp({handleClose, handleHome, handleNext}) {
    return (
        <div className='Overlay'>
            <div className='PopUp'>
                <p>Right</p>
                
                <button onClick={handleClose} className='close'>X</button>
                <button onClick={handleHome} className='home'>Home</button>
                <button onClick={handleNext} className='next'>Next</button>  
            </div>
        </div>
    )
}
