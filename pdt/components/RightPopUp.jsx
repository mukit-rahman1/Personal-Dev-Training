'use client';
import React, { useEffect, useState } from 'react'
import roasts from '@/assets/roasts.json';
import GifRight from './GifRight';

export default function RightPopUp({handleClose, handleHome, handleNext, correctCount, wrongCount}) {
    const [roast, setRoast] = useState('Loading...');

    useEffect(() => {
        const randomRoast = roasts[Math.floor(Math.random() * roasts.length)];
        setRoast(randomRoast.quote);
    }, []);

    return (
        <div className='Overlay'>
            <div className='PopUp'>

                <div className="popup-content">
                    <p className='p-3 quote text-center text-lg font-bold m-2'>That's {correctCount} corrects out of {wrongCount + correctCount}. Don't get too overconfident now.</p>

                    <div className="gifGallery">
                        <GifRight />
                    </div>

                    <p className='p-3 quote text-center text-lg font-bold m-3'>{roast}
                    <br></br>  
                    </p>

                    <button onClick={handleClose} className='close'>X</button>
                    <button onClick={handleHome} className='home'>Home</button>
                    <button onClick={handleNext} className='next'>Next</button>  
                </div>
            </div>
        </div>
    )
}
