import React from 'react'

import Herotext from './Herotext'
import Arrow from './Arrow'
const LeftContent = () => {
  return (
     <div className='h-full w-1/4 flex flex-col justify-between p-5 rounded-2xl'>
        <Herotext/>
        <Arrow/>
    </div>
  )
}

export default LeftContent
