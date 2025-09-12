import React from "react";
import BgImage from "../assets/pic_background.png";
import Icon from "../assets/explosion.svg";

const NewCollection = () => {
  return (
    <div style={{backgroundImage: `url(${BgImage})`}} className="min-h-screen w-full bg-center bg-cover text-white font-raleway">
      <div className="max-w-[1090px] mx-auto px-[18px] lg:px-0 pt-[50px] 2xl:pt-[130px]">
        <div className="flex items-top gap-[20px]">
          <img src={Icon} alt="icon" />
          <h2 className="text-[20px] sm:text-[36px] lg:text-[42px] font-[500] w-full lg:w-[451px]">Новая коллекция французских авторов</h2>
        </div>
        <p className="w-full md:w-[541px] font-[500] mt-[30px] text-[18px]">
          Сложно сказать, почему акционеры крупнейших компаний призывают нас к
          новым свершениям, которые, в свою очередь, должны быть заблокированы в
          рамках своих собственных рациональных ограничений. <br />
          <br />
          Принимая во внимание показатели успешности, граница обучения кадров
          предопределяет высокую востребованность направлений прогрессивного
          развития.
        </p>
        <button className='w-full sm:w-auto mb-[30px] sm:pb-0 py-[10px] md:py-[15px] px-[30px] md:px-[40px] text-primary-black cursor-pointer bg-[#EEDB6D] mt-[30px] '>Ознакомиться</button>
      </div>
    </div>
  );
};

export default NewCollection;
