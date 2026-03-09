import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'

const PlaceOrder = () => {

  const [method,setMethod] = useState('cod')
  const {navigate} = useContext(ShopContext);
  return (
    <div className='flex flex-col sm:flex-row justify-between pt-5 gap-4 sm:-pt-14 border-t min-h-[80vh] '>
      {/* left side */}
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>

        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>
        <div className='flex gap-3 '>
          <input placeholder='FIRST NAME' type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' />
          <input placeholder='LAST NAME' type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' />
        </div>
        <input placeholder='MOBILE NO.' type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' />
        <input placeholder='EMAIL' type="email" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' />
        <input placeholder='ADDRESS-FLAT NO. OR HOUSE NO. STREET ADDRESS' type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' />
        <input placeholder='AREA,LANDMARK etc.' type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' />
        <div className='flex gap-3 '>
          <input placeholder='CITY' type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' />
          <input placeholder='STATE' type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' />
        </div>
        <div className='flex gap-3 '>
          <input placeholder='PIN COAD' type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' />
          <input placeholder='COUNTERY' type="text" className='border border-gray-300 rounded py-1.5 px-3.5 w-full' />
        </div>



      </div>

      {/* Right side */}

      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal />
        </div>

        <div className='mt-12'>
          <Title text1={'Payment'} text2={'Method'} />

          {/* payment method */}
          <div onClick={()=>setMethod('stripe')} className='flex gap-3 flex-col lg:flex-row'>
            <div className='flex items-center border gap-3 p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe' ? 'bg-green-400' : ''}`}></p>
              <img src={assets.stripe_logo} className='h-5 mx-4' alt="" />
            </div>

            <div onClick={()=>setMethod('razorpay')} className='flex items-center border gap-3 p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''}`}></p>
              <img src={assets.razorpay_logo} className='h-5 mx-4' alt="" />
            </div>

            <div onClick={()=>setMethod('cod')} className='flex items-center border gap-3 p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-400' :''}`}></p>
              <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>

          <div className='w-full text-ent mt-8 '>
            <button onClick={()=>navigate('/orders')} className='bg-black text-white px-16 py-3 text-sm cursor-pointer'>PLACE ORDER</button>
          </div>
        </div>

      </div>




    </div>
  )
}

export default PlaceOrder