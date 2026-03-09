import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {

  const {productId} = useParams();
  const {products,currency,addToCart} = useContext(ShopContext)
  const [productData,setProductData] = useState(false);
  const [image,setImage] = useState('');
  const [size,setSize] = useState('')

  const fetchProductData = async() => {

    products.map((item)=>{
      if(item._id === productId)
      {
        setProductData(item)
        setImage(item.image[0])
        // console.log(item)
        return null
      }

    })


  }

  useEffect(()=>{
    fetchProductData();

  },[productId,products])

  




  return productData ? (
    <div className='border-top-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>

      {/* product data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>

        {/* product image */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>

          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
                {
                  productData.image.map((item,index)=>(

                    <img onClick={()=>setImage(item)} src={item} alt="" key={index} className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer' />



                    ) )
                }
          </div>
          <div className='w-full sm:w-[80%]'>

            <img src={image} alt="" className='w-full h-auto'/>

          </div>

        </div>

        {/* product data */}
        <div className='flex-1'>

          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className='w-3 5' />
            <img src={assets.star_icon} alt="" className='w-3 5' />
            <img src={assets.star_icon} alt="" className='w-3 5' />
            <img src={assets.star_icon} alt="" className='w-3 5' />
            <img src={assets.star_dull_icon} alt="" className='w-3 5' />
            <p className='pl-2'>(142)</p>
          </div>
          <p className='mt-2 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-500 m:w-4/5'>{productData.description}</p>
          <div className='flex flex-col gap-4 my-2'>
            <p>Select size</p>
            <div className='flex gap-2'>
              {
                productData.sizes.map((item,index)=>(
                  <button onClick={()=>setSize(item)} className={`cursor-pointer border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500':''}`} key={index}>{item}</button>
                ))
              }
            </div>
          
          </div>
           <button onClick = {()=>addToCart(productData._id,size)} className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700 cursor-pointer'>ADD TO CART</button>
           <hr className='mt-8 sm:w-4/5'/>
           <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% original product</p>
            <p>Cash on delivery is available</p>
            <p>Easy return upto 7 days according to the policy</p>
           </div>

        </div>

      </div>

      {/* description & review section */}
      <div className='mt-20'>
        <div className='flex'>
          <b className='border px-5 py-3 text-sm cursor-pointer'>Description</b>
          <p className='border px-5 py-3 text-sm cursor-pointer'>Review(122)</p>
        </div>
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray 500'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto maxime consequatur corporis, temporibus sit magni deleniti mollitia perferendis quibusdam dicta pariatur suscipit ipsam minima voluptatum veniam maiores enim quaerat. Distinctio!</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni, error quaerat. Provident deleniti quaerat laborum. Sequi mollitia cumque nemo totam ipsam et obcaecati quam, unde, voluptates impedit eaque veniam deserunt.</p>

        </div>
      </div>
      {/* related product */}

      <RelatedProducts category={productData.category} subCategory={productData.subCategory}/>


    </div>
  ): <div className='opacity-0'></div>
}

export default Product