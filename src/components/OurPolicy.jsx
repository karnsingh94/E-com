import React from 'react'
import { assets } from '../assets/assets'

const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 text-center py-12 text-xs sm:text-sm md:text-base text-gray-700'>
        <div>
            <img src={assets.exchange_icon} alt="" className='w-12 m-auto mb-5' />
            <p className='font-semibold'>Easy Exchange Policy</p>
            <p className='text-gray-400'>We Offer Hassle Free Exchange Policy</p>
        </div>

        <div>
            <img src={assets.quality_icon} alt="" className='w-12 m-auto mb-5' />
            <p className='font-semibold'>7 DAYS Policy</p>
            <p className='text-gray-400'>We PROVIDE 7 DAYS RETURN Policy</p>
        </div>

        <div>
            <img src={assets.support_img} alt="" className='w-12 m-auto mb-5' />
            <p className='font-semibold'>BEST CUSTOMER SUPPORT </p>
            <p className='text-gray-400'>We PROVIDE 24/7 CUSTMOER SUPPORT</p>
        </div>
    </div>
  )
}

export default OurPolicy