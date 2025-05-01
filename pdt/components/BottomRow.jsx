import React from 'react'

export default function BottomRow({handleWrong, handleRight, handleSkip}) {
  return (<div className='absolute top-10/12 left-1/2 -translate-x-1/2 -translate-y-1/2
    flex justify-center gap-10'>
    <button className='wrong' onClick={handleWrong}>Wrong</button>
    <button className='right' onClick={handleRight}>Right</button>
    <button className='skip' onClick={handleSkip}>Skip</button>
    </div>
  )
}