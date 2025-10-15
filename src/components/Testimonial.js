import Image from 'next/image'
import React from 'react'

const Testimonial = () => {
  return (
    <div className='container py-16'>
      <h2 className='font-medium text-2-xl pb-4'>What Our Clients Say</h2>
      <div className='grid md:grid-cols-[300px_1fr] gap-4'>
        <div className='border border-gray-300 rounded-2xl grid place-items-center p-6 lg:p-0'>
          <div className='text-center flex flex-col gap-1 items-center'>
            <Image className='rounded-full inline-block' src='/user.jpg' alt='profile' width={80} height={80} />
            <h2 className='text-gray-500 font-black text-[20px]'>Elsa Doe</h2>
            <p>CEO Tech Company</p>
            <Image className='inline-block py-2' src='/quotes.svg' alt='quotes' width={30} height={30} />
            <p className='max-w-[200px] text-gray-500'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>

        <div className="bg-red-600 bg-[url(/cta-banner.jpg)] bg-cover rounded-2xl h-[500px] grid place-items-center">
          <div className='bg-[#fffffab] min-w-[270px] sm:min-w-[300px] md:min-w-[500px] rounded-xl py-8 sm:px-8 px-2 grid place-items-center text-center text-white backdrop-blur-sm gap-3'>
            <button className='bg-black text-white p-2 rounded-md'>25% OFF!</button>
            <h2 className='font-extrabold text-2xl text-[#272727]'>Summer Collection</h2>
            <p className='text-gray-500 text-[20px]'>Don't miss out on our exclusive summer collection. Shop now and enjoy 25% off on all items!</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Testimonial
