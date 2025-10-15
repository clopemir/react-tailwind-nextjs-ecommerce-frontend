import React from 'react'
import { BsFacebook, BsTwitter, BsInstagram } from 'react-icons/bs'

const HeaderTop = () => {
  return (
    <div className='border-b border-gray-200 hidden sm:block '>

        <div className='container py-4'>

            <div className='flex justify-between items-center'>

                <div className='hidden lg:flex gap-2'>
                    <div className='header_top__icon_wrapper'>
                        <BsFacebook />
                    </div>
                     <div className='header_top__icon_wrapper'>
                        <BsTwitter />
                    </div>
                    <div className='header_top__icon_wrapper'>
                        <BsInstagram />
                    </div>
                </div>

                <div className='text-gray-400 text-sm'>
                    <strong>FREE SHIPPING </strong>
                    <span>ON ALL ORDERS OVER $50</span>
                </div>
                
                <div>
                    <select name='currency' id='currency' className='bg-transparent text-gray-600 text-sm outline-none'>
                        <option value='USD'>USD $</option>
                        <option value='EUR'>MXN $</option>
                    </select>

                    <select name='language' id='language' className='bg-transparent text-gray-600 text-sm outline-none'>
                        <option value='EN'>English</option>
                        <option value='ES'>Español</option>
                    </select>
                </div>

            </div>
        </div>
    </div>
  )
}

export default HeaderTop