import React from 'react'
import ProductCard from './ProductCard'

const productsData = [
    {
        id: 1,
        img: '/jacket-1.jpg',
        desc: 'Men Yarn Fleeze Full-Zip Jacket',
        rating: 4,
        price: '55.99'
    },
    {
        id: 2,
        img: '/skirt-1.jpg',
        desc: 'Black Floral Wrap Midi Skirt',
        rating: 5,
        price: '39.90'
    },
    {
        id: 3,
        img: '/shirt-1.jpg',
        desc: 'Men Casual Shirt Cotton Linen',
        rating: 4,
        price: '29.99'
    },
    {
        id: 4,
        img: '/jacket-2.jpg',
        desc: 'Men Yarn Jacket',
        rating: 4,
        price: '55.99'
    },
    {
        id: 5,
        img: '/sports-1.jpg',
        desc: 'Men Sport Shoes',
        rating: 4,
        price: '55.99'
    },
    {
        id: 6,
        img: '/shirt-1.jpg',
        desc: 'Men Casual Shirt Cotton Linen',
        rating: 4,
        price: '29.99'
    },
    {
        id: 7,
        img: '/jacket-2.jpg',
        desc: 'Men Yarn Jacket',
        rating: 4,
        price: '55.99'
    },
    {
        id: 8,
        img: '/sports-1.jpg',
        desc: 'Men Sport Shoes',
        rating: 4,
        price: '55.99'
    }
    
]

const NewProducts = () => {
  return (
    <div className='container'>
        <h2 className='font-bold text-2xl mt-4'>
            New Arrivals
        </h2>
        <div  className="mt-6 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:gap-x-8">
        {
            productsData.map(product => (
                <ProductCard key={product.id} product={product} />
            ))
        }
        </div>
  
    </div>
  )
}

export default NewProducts