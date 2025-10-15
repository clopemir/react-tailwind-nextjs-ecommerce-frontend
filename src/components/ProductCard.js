import React from 'react'
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

const ProductCard = ({ product }) => {
  const { id, img, desc, rating, price } = product;
return (
    <div key={id} className='group relative'>
        <img
            src={img}
            alt={desc}
            className='aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80'
        />
        <div className='mt-4 flex justify-between'>
            <div>
                <h3 className='text-sm text-gray-700'>
                    <a href='#'>
                        <span aria-hidden="true" className="absolute inset-0" />
                        {desc}
                    </a>
                </h3>
                <p className='mt-1 text-sm text-gray-500 flex items-center'>
                    Rating:&nbsp;
                    {Array.from({ length: rating }).map((_, i) => (
                        <AiFillStar key={i} className="text-yellow-500" />
                    ))}
                    {Array.from({ length: 5 - rating }).map((_, i) => (
                        <AiOutlineStar key={i} className="text-yellow-500" />
                    ))}
                </p>
            </div>
            <p className='text-sm font-medium text-gray-900'>
                {`Price: $${price}`} &nbsp;
                <del>{` $${parseInt(price * 1.2)}`}.00</del>
            </p>
        </div>
    </div>
)
}

export default ProductCard  