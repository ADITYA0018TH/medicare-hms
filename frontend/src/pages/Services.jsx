import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Services = () => {
    // Placeholder services data until backend integration or assets update
    const services = [
        { name: 'Full Body Checkup', price: 50, description: 'Comprehensive health assessment', image: '' },
        { name: 'Blood Test', price: 20, description: 'Complete blood count and analysis', image: '' },
        { name: 'X-Ray', price: 30, description: 'Digital radiography services', image: '' },
        { name: 'MRI Scan', price: 150, description: 'Magnetic Resonance Imaging', image: '' },
        { name: 'CT Scan', price: 100, description: 'Computed Tomography', image: '' },
        { name: 'Dental Checkup', price: 40, description: 'Oral health examination', image: '' },
    ]

    return (
        <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
            <h1 className='text-3xl font-medium'>Medical Services</h1>
            <p className='sm:w-1/3 text-center text-sm'>Affordable and reliable medical services for your well-being.</p>
            <div className='w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
                {services.map((item, index) => (
                    <div className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={index}>
                        <div className='h-40 bg-blue-50 flex items-center justify-center text-4xl text-blue-200 font-bold'>
                            {/* Placeholder for image */}
                            {item.name[0]}
                        </div>
                        <div className='p-4'>
                            <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                            <p className='text-gray-600 text-sm'>{item.description}</p>
                            <p className='text-gray-900 font-bold mt-2'>${item.price}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Services
