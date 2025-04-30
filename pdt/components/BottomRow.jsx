import React from 'react'

export default function BottomRow({handleWrong, handleRight, handleSkip}) {
  return (<div className='absolute top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2'>
    <button className='font' onClick={handleWrong}>Wrong</button>
    <button className='right' onClick={handleRight}>Right</button>
    <button className='skip' onClick={handleSkip}>Skip</button>
    </div>
  )
}