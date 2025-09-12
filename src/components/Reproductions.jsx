import React, { useState } from "react";
import { data } from "../reproductionsData";

const Reproductions = () => {
    
    const [location, setLocation] = useState('Франция');

    const filteredData = data.filter((item) =>
    location ? item.location === location : true
  );

  return (
    <div className="max-w-[1090px] mx-auto px-[18px] lg:px-0 font-raleway my-[40px]">
      <div className="flex flex-col sm:flex-row items-left md:items-center gap-[10px] justify-between">
        <h2 className="text-[30px] lg:text-[44px] text-primary-black">Репродукции</h2>
        <div className="flex gap-[10px] font-[500]">
          <button onClick={() => setLocation('Франция')} className={`text-[12px] md:text-[16px] py-[5px] px-[15px] rounded-[20px] cursor-pointer ${location === 'Франция' ? 'bg-primary-green text-white' : 'bg-[#D4E8D9] text-primary-black '}`}>Франция</button>
          <button onClick={() => setLocation('Германия')} className={`text-[12px] md:text-[16px] py-[5px] px-[15px] rounded-[20px] cursor-pointer ${location === 'Германия' ? 'bg-primary-green text-white' : 'bg-[#D4E8D9] text-primary-black '}`}>Германия</button>
          <button onClick={() => setLocation('Англия')} className={`text-[12px] md:text-[16px] py-[5px] px-[15px] rounded-[20px] cursor-pointer ${location === 'Англия' ? 'bg-primary-green text-white' : 'bg-[#D4E8D9] text-primary-black '}`}>Англия</button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full my-[20px]">
        {filteredData.map((item, index) => {
            return(
                <div key={index} className="bg-[#E1EDE6] p-[18px] ">
                        <img src={item.img} alt="img" className="w-full" />
                    <p className="text-secondary-black text-[14px] mt-[10px]">{item.author}</p>
                    <h4 className="text-primary-black text-[22px] font-[500]">{item.name}</h4>
                    <p className="text-primary-black mb-[10px] font-[500]">{item.type}</p>
                    <p className="text-primary-green text-[22px] mt-[30px]">{item.price}</p>
                    <button className="w-full border border-primary-green py-[15px] mt-[20px] text-primary-green hover:bg-primary-green hover:text-white duration-300 cursor-pointer">В корзину</button>
                </div>
            )
        })}
      </div>
    </div>
  );
};

export default Reproductions;
