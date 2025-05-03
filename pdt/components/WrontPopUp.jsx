
'use client';
import React, { useEffect, useState } from 'react'
import quotes from '@/assets/quotes.json';
import GifGallery from '@/components/GifGallery';

export default function WrontPopUp({handleClose, handleHome, handleNext, wrongCount, correctCount}) {


    const [quote, setQuote] = useState('Loading...');

    useEffect(() => {
        const fetchQuote = async () => {
            const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
            setQuote('"' + randomQuote.q + '" - ' + randomQuote.a + '"');
        }
        fetchQuote();
    }, []);

    return (
        <div className='Overlay'>
            <div className='PopUp'>
                <p className='absolute p-3 quote top-1/12 left-1/2 -translate-x-1/2 
                -translate-y-1/2 text-center text-lg font-bold m-2'>That's {wrongCount} wrongs out of {wrongCount + correctCount}. You need to LOCK IN what r u doing?</p>
                <div className="gifGallery">
                    <GifGallery key={Date.now()}/>
                </div>
                <p className='absolute p-3 quote top-8/12 left-1/2 -translate-x-1/2 
                -translate-y-1/2 text-center text-lg font-bold m-2'>
                    {quote}
                <br></br>
                </p>
                <button onClick={handleClose} className='close'>X</button>
                <button onClick={handleHome} className='home'>Home</button>
                <button onClick={handleNext} className='next'>Next</button>  
            </div>
        </div>
    )
}