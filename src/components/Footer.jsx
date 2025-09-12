import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import Logo from '../assets/logo.svg';

const Footer = () => {
  return (
    <footer className="bg-[#E1EDE6] text-primary-black py-8 px-4 lg:px-12 font-raleway">
      <div className="max-w-[1220px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <a href="#">
            <img src={Logo} alt="logo" />
          </a>
          <p className="text-[14px] my-2">+7 (999) 543-54-54</p>
          <p className="text-[14px]">Мастерская</p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Репродукции</h3>
          <ul className="space-y-1 text-[14px]">
            <li>Франция</li>
            <li>Германия</li>
            <li>Англия</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Новинки</h3>
          <ul className="space-y-1 text-[14px]">
            <li>2021</li>
            <li>2020</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">О нас</h3>
          <ul className="space-y-1 text-[14px]">
            <li>Художники</li>
            <li>Менеджеры</li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1220px] mx-auto mt-8 flex flex-col md:flex-row items-center justify-between text-[13px] gap-4">
        <p>Ink. House ® All rights reserved</p>
        <div className="flex gap-4 text-primary-black">
          <a href="#">
            <FaFacebookF />
          </a>
          <a href="#">
            <FaInstagram />
          </a>
          <a href="#">
            <FaYoutube />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
