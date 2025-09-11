import React, { useState } from "react";
import Logo from "../assets/logo.svg";
import { FiShoppingCart } from "react-icons/fi";
import { GrClose, GrMenu } from "react-icons/gr";

const Header = () => {
    const [nav, setNav] = useState(false);
    const handleClick = () => setNav(!nav);
  return (
    <div className="bg-[#E1EDE6] fixed w-full font-raleway">
        <div className="max-w-[1090px] mx-auto px-[16px] lg:px-0 flex flex-col md:flex-row items-center justify-between h-auto md:h-[80px]">
      <a href="#" className="pt-[10px] md:pt-0">
        <img src={Logo} alt="logo" className="w-[120px] md:w-auto" />
      </a>
      <nav className="flex justify-between md:justify-items-normal w-full md:w-auto items-center font-[500] text-primary-black pb-[10px] border-t border-[#C3D1C6] md:border-none pt-[10px] md:pt-0 mt-[10px]">
        <div className="hidden sm:flex items-center gap-[20px] md:gap-[40px] mr-[20px] md:mr-[40px] text-[14px] md:text-[16px]">
          <a href="#">Репродукции</a>
          <a href="#">Новинки</a>
          <a href="#">О нас</a>
        </div>
        <div className="block sm:hidden text-[18px]" onClick={handleClick}>
            <GrMenu />
        </div>
        <div className={`absolute top-0 w-full h-screen flex flex-col bg-[#E1EDE6] mt-[50px] p-[20px] pt-[15px] items-left gap-[30px] text-[14px] transition-all duration-300 ${nav ? 'left-0' : 'left-[-100%]'}`}>
           <GrClose onClick={handleClick} />
          <a href="#" onClick={handleClick}>Репродукции</a>
          <a href="#" onClick={handleClick}>Новинки</a>
          <a href="#" onClick={handleClick}>О нас</a>
        </div>
        <div>
          <a href="#">
            <FiShoppingCart className="text-[16px] md:text-[18px]" />
          </a>
        </div>
      </nav>
        </div>
    </div>
  );
};

export default Header;
