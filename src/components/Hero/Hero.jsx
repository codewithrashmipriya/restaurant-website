import React from 'react'
import bgImg from "../../assets/img/hero/bgImgHero.png";
import Disc1 from "../../assets/img/hero/biryani1.png";
import Disc2 from "../../assets/img/hero/biryani2.png";
import Disc3 from "../../assets/img/hero/biryani3.png";

const ImageList = [
    {
        id: 1,
        image: Disc1,
    },
    {
        id: 2,
        image: Disc2,
    },
    {
        id: 3,
        image: Disc3,
    },
];

const bgFullImg = {
    backgroundImage: `url(${bgImg})`,
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    width: "100%",
    height: "100%",
};

const hero = () => {
    const [imageId, setImageId] = React.useState(Disc1);
    return (
        <>
            <div style={bgFullImg} className='min-h-[550px] sm:min-h-[600px] bg-gray-100 dark:bg-gray-950 dark:text-white duration-200 flex justify-center items-center'>
                <div className='container pb-8 sm:pb-0'>
                    <div className='grid grid-cols-2'>
                        {/* text content section */}
                        <div data-aos="zoom-out" data-aos-duration="400" data-aos-once="true"                         className='flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1'>
                            <h1 className='text-5xl sm:text-6xl lg:text-7xl font-bold'>
                                Welcome to the Foodie Zone
                            </h1>
                            <p className='text-sm'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eligendi placeat illum, enim amet voluptatibus perferendis officiis incidunt quo blanditiis soluta?</p>
                            <div>
                                <button className='bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full hover:scale-105 duration-200'>Order Now</button>
                            </div>
                        </div>
                        {/* image section */}
                        <div className='order-1 sm:order-2 min-h-[450px] sm:min-h-[450px] flex justify-center items-center relative'>
                            {/* main-image section */}
                            <div className='flex justify-center items-center h-[300px] sm:h-[450px] overflow-hidden '>
                                <img 
                                data-aos="zoom-in" data-aos-duration="300" data-aos-once="true"
                                src={imageId} alt="" className='w-[300px] sm:w-[450px] mx-auto spin'
                                />
                            </div>
                            {/* image list section */}
                            <div className='flex lg:flex-col lg:top-1/2 lg:translate-y-1/2 lg:py-2 justify-center gap-4 absolute bottom-[0px] lg:-right-10 bg-white/30 rounded-full'>
                                {
                                    ImageList.map((item) => (
                                        <img 
                                        data-aos="zoom-in" data-aos-duration="400" data-aos-once="true"

                                            key={item.id}
                                            src={item.image}
                                            className='max-w-[80px] h-[80px] object-contain inline-block hover:scale-105 duration-200'
                                            onClick={() => {
                                                setImageId(
                                                    item.id === 1 ?
                                                        Disc1 : item.id === 2 ? Disc2 : Disc3
                                                );
                                            }}
                                        />
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default hero