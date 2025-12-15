import React from "react"
import { ArrowRight } from 'lucide-react'

const RightCardContent = (props) => {
  return (

   <div className="absolute top-0 left-0 h-full w-full p-4 flex flex-col justify-between ">
         <h2 className='bg-white rounded-full flex justify-center items-center text-xl font-semibold h-8 w-8'>{props.id+1}</h2>
      <div>
         <p className='text-shadow-2xs text-s leading-normal white-grey mb-4 font-normal'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas a omnis sint earum facere, accusantium maxime vero, tempore non explicabo, fuga laudantium perferendis consequuntur nobis
         laborum debitis esse inventore ratione?</p>
      <div className='flex justify-between'>
          <button style={{backgroundColor:props.color}} className='text-white px-8 py-2 rounded-full text-md font-semibold'>{props.tag}</button>
          <button className='bg-blue-600 text-white px-4 py-2 rounded-full text-md font-semibold'><ArrowRight size={25}/></button>
      </div>
      </div>
    </div>

  )
}
export default RightCardContent
