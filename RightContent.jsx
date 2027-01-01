import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id="right" className='h-full p-6 w-3/4 rounded-4xl flex flex-nowrap overflow-x-auto gap-5'>
      {props.users.map(function(elem,idx) {
        return <RightCard key={idx} img={elem.img} tag={elem.tag} id={idx} color={elem.color}/>
      })}

    </div>
  )
}

export default RightContent
