import React from 'react'



const NavBar = () => {

  const links = [
    { desc: 'HOME', url: '/' },
    { desc: 'SHOP', url: '/shop' },
    { desc: 'ABOUT', url: '/about' },
    { desc: 'CONTACT', url: '/contact' }
  ];

  return (
    <div className='hidden lg:block'>
        <div className='container'>
            <div className='flex w-fit gap-10 mx-auto font-medium py-4 text-gray-800'>
                {links.map((link, index) => (
                    <div key={index}>
                      <a className='navbar__link relative' href={link.url}>{link.desc}</a>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default NavBar