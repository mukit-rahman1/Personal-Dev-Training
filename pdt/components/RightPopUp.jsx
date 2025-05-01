'use client';
import React, { useEffect, useState } from 'react'
import roasts from '@/assets/roasts.json';
import GifRight from './GifRight';

export default function RightPopUp({handleClose, handleHome, handleNext}) {
    const [roast, setRoast] = useState('Loading...');

    useEffect(() => {
        const randomRoast = roasts[Math.floor(Math.random() * roasts.length)];
        setRoast(randomRoast.quote);
    }, []);

    return (
        <div className='Overlay'>
            <div className='PopUp'>
                <div className="gifGallery">
                    <GifRight />
                </div>
                <p className='relative p-3 quote top-8/12 left-1/2 -translate-x-1/2 
                -translate-y-1/2 text-center text-lg font-bold m-3'>{roast}
                <br></br>  
                </p>
                <button onClick={handleClose} className='close'>X</button>
                <button onClick={handleHome} className='home'>Home</button>
                <button onClick={handleNext} className='next'>Next</button>  
            </div>
        </div>
    )
}
