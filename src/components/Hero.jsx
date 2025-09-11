import React from 'react';
import HeroImg from '../assets/hero_img.png';

const Hero = () => {
    return (
        <div className='max-w-[1090px] mx-auto px-[18px] lg:px-0 flex items-center justify-center sm:justify-between pt-[100px]'>
            <div>
                <img src={HeroImg} alt="hero-img" className='hidden sm:block w-[500px]' />
            </div>
            <div className='font-raleway mt-[20px] sm:mt-0'>
                <h1 className='text-[40px]/[44px] lg:text-[54px]/[60px] w-full sm:w-[330px] lg:w-[450px] font-[500] text-primary-black'>Реплики картин от <span className='text-primary-green'>Ink. House</span></h1>
                <p className='text-secondary-black w-full sm:w-[330px] lg:w-[500px] my-[20px] font-[500]'>Высокое качество отрисовки на плотной бумаге или льняном холсте. Редкие произведения, доступные цены.</p>
                <button className='py-[10px] md:py-[15px] px-[30px] md:px-[40px] border border-primary-green text-primary-green cursor-pointer hover:bg-primary-green hover:text-white duration-300'>Продукция</button>
            </div>
        </div>
    );
};

export default Hero;