import React from 'react'
import {ArrowRight} from 'lucide-react'
const RightCardContent = (props) => {
  return (
     <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='bg-white text-xl font-semibold rounded-full h-12 w-12 flex justify-center items-center'>{props.id+1}</h2>
            <div>
                <p className='text-lg text-white flex mt-45 leading-relaxed'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consectetur debitis iusto ipsam! Delectus, modi! Nam?</p>
            </div>
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}} className=' text-white font-medium px-8 py-3 rounded-full'>{props.tag}</button>
                <button className=' text-white font-medium px-3 py-3 rounded-full'><ArrowRight/></button>
            </div>
    </div>
  )
}
export default RightCardContent