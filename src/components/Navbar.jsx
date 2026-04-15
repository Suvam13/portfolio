import React from 'react'
import { navMenu } from '../assets/asstes'
import { FaArrowRight } from 'react-icons/fa6'

const Navbar = () => {
  return (
    <div className='fixed w-full py-4 z-50 bg-white shadow-[0_10px_20px_rgba(221,116,39,0.2)]'>
        <div className='max-w-7xl mx-auto px-6'>
            <div className='flex justify-between items-center'>
                {/* Logo */}
                <div className='text-2xl font-bold'>
                    <span className="font-orbitron bg-gradient-to-r from-[#DD7427] to-[#EFD818] bg-clip-text text-transparent">
                        SUVAM YADAV
                    </span>
                </div>
                {/* Navigation Menu */}
                <div className='hidden md:flex space-x-8 border-2 rounded-full px-10 py-4' style={{borderColor: '#EFD818'}}>
                    {
                    navMenu.map((item, index) => (
                        <a key={index} href={`#${item}`} className='hover:text-orange-600 transition duration-300' style={{color: '#333'}}>{item}</a>
                    ))}
                </div>
                {/* buttons */}
                <div>
                    <a href="/src/assets/Suvam_Yadav_Resume.pdf" download>
                        <button className='px-10 py-4 rounded-full flex items-center gap-2 cursor-pointer transition duration-300 border-2 font-semibold hover:shadow-lg'
                            style={{
                                borderColor: '#DD7427',
                                color: '#DD7427'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor = '#DD7427'
                                e.target.style.color = 'white'
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = 'transparent'
                                e.target.style.color = '#DD7427'
                            }}
                        >
                            Resume
                            <FaArrowRight className='text-sm' />
                        </button>
                    </a>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Navbar