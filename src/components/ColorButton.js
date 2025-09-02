import React from 'react'

function ColorButton({colors, execOnClick}) {
  return (
    <div>
        {colors.map(coloor => (
            <button 
            key={coloor} 
            onClick={() => {execOnClick(coloor)}} 
            style={{backgroundColor:coloor}} 
            className='p-4 rounded m-2 capitalize border-white text-orange-400'>{coloor}</button>
        ))}
    </div>
  )
}

export default ColorButton