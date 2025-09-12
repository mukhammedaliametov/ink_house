import React from 'react';
import AboutImg from '../assets/about.png';
import Avatar1 from '../assets/avatar1.svg';
import Avatar2 from '../assets/avatar2.svg';
import Avatar3 from '../assets/avatar3.svg';

const About = () => {
    return (
        <div className='max-w-[1090px] mx-auto px-[16px] lg:px-0 flex flex-col lg:flex-row items-start lg:items-center gap-[30px] font-raleway py-[80px]'>
                <img src={AboutImg} alt="about-img" />
            <div>
                <h3 className='text-[32px] lg:text-[40px] font-[500] text-primary-black'>Наша команда</h3>
                <p className='my-[15px] text-primary-black'>Значимость этих проблем настолько очевидна, что базовый вектор развития позволяет оценить значение экспериментов, поражающих по своей масштабности и грандиозности. Мы вынуждены отталкиваться от того, что консультация с широким активом.</p>
                <div className='flex items-center gap-[20px]'>
                    <img src={Avatar1} alt="avatar1" className='w-[60px]' />
                    <img src={Avatar2} alt="avatar1" className='w-[60px]' />
                    <img src={Avatar3} alt="avatar1" className='w-[60px]' />
                </div>
            </div>
        </div>
    );
};

export default About;