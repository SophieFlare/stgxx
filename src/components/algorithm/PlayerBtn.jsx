import React from 'react'

const PlayerBtn = ({onClick}) => {
  return (
    <div>
        <button
          onClick={onClick}
          className="
            fixed bottom-2 right-[30%] -translate-x-1/2
            z-[9999]
            px-4 py-2
            
            text-[#ff0033]
            font-mono text-5xl
           ">
        𖨆
        </button>
     </div>
  )
}

export default PlayerBtn