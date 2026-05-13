import LogoSIER from "../../assets/img/logoSIER.png";
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";
import Button from "../Elements/Button/Index";

const NavigationBar = () => {
  return (
    <nav className="flex flex-row bg-[#F6F7FB] px-24 py-4 justify-between w-full text-slate-700 fixed top-0 z-10 ">
      <div>
        <img src={LogoSIER} alt="Login" className="h-12" />
      </div>
      <div className="flex flex-row gap-4 items-center">
        <a href="#">Sport Venue</a>
        <div className="flex gap-1 justify-center items-center">
          <a href="#">Merchent Site</a>
          <ArrowUpRightIcon className="h-5 w-5" />
        </div>
        <Button className="">Join Now</Button>
      </div>
    </nav>
  );
};

export default NavigationBar;
