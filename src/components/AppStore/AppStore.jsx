import React from 'react'
import PlayStoreImg from "../../assets/img/appStore/play_store.png"
import AppleStoreImg from "../../assets/img/appStore/apple_store.png"
import Gif from "../../assets/img/appStore/mobile_bike.gif"


const AppStore = () => {
    return (
        <>
            <div className="py-14 bg-gray-100 dark:dark:bg-gray-800">
                <div className="container">
                    <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4">
                        <div data-aos="fade-up" data-aos--duration="300"
                         className='space-y-6 max-w-xl mx-auto'>
                            <h1 className='text-2xl text-center sm:text sm:text-4xl font-semibold dark:text-gray-400 text-gray-700'>Foodly is Available for Android and IOS</h1>
                            <div className='flex flex-wrap justify-center sm:justify-start items-start'>
                                <a href="#">
                                    <img src={PlayStoreImg} alt="playstore" className='max-w-[150px] sm:max-w-[120px] md:max-w-[200px]' />
                                </a>
                                <a href="#">
                                    <img src={AppleStoreImg} alt="app,estore" className='max-w-[150px] sm:max-w-[120px] md:max-w-[200px]' />
                                </a>
                            </div>
                        </div>

                        <div data-aos="zoom-in" data-aos--duration="300">
                            <img src={Gif} alt="gif" className='="max-w-[300px] mx-auto' />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AppStore