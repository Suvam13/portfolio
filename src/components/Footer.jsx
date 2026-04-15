import React from 'react'

const Footer = () => {
  return (
    <div className='py-12 border-t-2' style={{borderColor: '#EFD818', backgroundColor: '#FFFEF5'}}>
        <div className='max-w-7xl mx-auto px-6'>
            <div className='flex flex-col md:flex-row items-center justify-between'>
                <div className='mb-6 md:mb-0'>
                    <span className='uppercase text-2xl font-bold' style={{color: '#DD7427'}}>Suvam Yadav</span>
                </div>
                <div className='flex space-x-6 mb-6 md:mb-0'>
                    <a href='https://www.linkedin.com/in/suvamyadav/' target='_blank' rel='noopener noreferrer' className='transition duration-300 font-semibold hover:opacity-80' style={{color: '#DD7427'}}>LinkedIn</a>
                    <a href='https://github.com/Suvam13' target='_blank' rel='noopener noreferrer' className='transition duration-300 font-semibold hover:opacity-80' style={{color: '#DD7427'}}>GitHub</a>
                </div>
                <div className='text-gray-700 text-sm'>
                    @2026 Suvam Yadav. All rights reserved.
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer