
'use client';
import React, { useEffect, useState } from 'react'
import quotes from '@/assets/quotes.json';

export default function WrontPopUp({handleClose, handleHome, handleNext}) {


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
                <p className='relative p-3 quote top-7/12 left-1/2 -translate-x-1/2 
                -translate-y-1/2 text-center text-lg font-bold m-3'>{quote}
                <br></br>
                </p>
                <button onClick={handleClose} className='close'>X</button>
                <button onClick={handleHome} className='home'>Home</button>
                <button onClick={handleNext} className='next'>Next</button>  
            </div>
        </div>
    )
}