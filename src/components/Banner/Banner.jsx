import React from 'react'
import Disc1 from "../../assets/img/hero/Biryani1.png"
import { GrSecure } from 'react-icons/gr'
import { IoFastFood } from 'react-icons/io5'
import { GiFoodTruck } from 'react-icons/gi'

const Banner = () => {
    return (
        <>
            <div className='min-h-[550px]'>
                <div>
                    <div className='container' data-aos="slide-up" data-aos--duration="300">
                        <div className='grid grid-cols-2 sm:grid-cols-2 gap-6'>
                            {/* image section */}
                            <div>
                                <img src={Disc1} alt="" className='max-w-[430px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,0.1)]' />
                            </div>
                            {/* text-content-section */}
                            <div className='flex flex-col justify-center gap-6 sm:pt-0'>
                                <h1 className='text-3xl sm:text-4xl font-bold'>Lorem ipsum dolor sit amet.</h1>
                                <p className='text-sm text-gray-500 tracking-wide leading-5'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Veritatis eaque repellendus repellat?
                                    <br />
                                    <br />
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt laboriosam non praesentium minima reiciendis impedit.
                                </p>

                                {/* deliver process */}
                                <div className='flex gap-6'>
                                    <div>
                                        <GrSecure className="text-4xl h-20 w-20 shadow-sm p-5 rounded-full bg-violet-100 dark:bg-violet-500" />
                                    </div>
                                    <div>
                                        <IoFastFood className="text-4xl h-20 w-20 shadow-sm p-5 rounded-full bg-orange-100 dark:bg-orange-500" />
                                    </div>
                                    <div>
                                        <GiFoodTruck className ="text-4xl h-20 w-20 shadow-sm p-5 rounded-full bg-green-100 dark:bg-green-500" />
                                    </div>
                                </div>
                                <div>
                                    <button className='bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full hover:scale-105 duration-200'>order Now</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Banner