import Image from 'next/image'
import React from 'react'

export const SlideComponent = ( slide ) => {
  const { id, image, title, mainTitle, price, ctaAction } = slide;
  const { currentSlide } = slide;
  return (
    <div
      key={id}
      className={`absolute inset-0 outline-none border-none transition-opacity duration-1000 ease-in-out ${id === currentSlide + 1 ? 'opacity-100' : 'opacity-0'
        }`}
    >

      <div className="absolute left-[30px] md:left-[70px] max-w-[250px] sm:max-w-[350px] top-[50%] -translate-y-[50%] space-y-2 lg:space-y-4 bg-gray-200 sm:bg-transparent p-4 sm:p-0 rounded-lg sm:rounded-none z-10">

        <h3 className='text-[var(--accent)] text-[24px] lg:text-[28px]'>{title}</h3>
        <h2 className='text-[26px] md:text-[30px] lg:text-[44px]  font-bold text-black leading-[1.2]'>{mainTitle}</h2>

        <h3 className='text-[24px] text-gray-500'>
          starting at {' '}<strong className='text-[20px] md:text-[24px] lg:text-[30px]'>{price}</strong>.00
        </h3>

        <div className='bg-[var(--accent)] text-white text-[14px] md:text-[16px] p-2 px-4 rounded-lg inline-block cursor-pointer hover:bg-black'>
          Shop Now
        </div>

      </div>
      <Image
        className='w-full h-full rounded-xl object-cover object-right md:object-left-bottom'
        src={image}
        alt={title}
        width={2000}
        height={2000}
      />
    </div>
  )
}
