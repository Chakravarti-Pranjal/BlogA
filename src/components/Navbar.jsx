import { PencilLine } from "lucide-react";
import React from "react";

const Navbar = () => {
  return (
    <div className="w-full p-4 shadow">
      <div className="flex items-center justify-between gap w-11/12 mx-auto">
        <div className="text-[#11C1D4] text-2xl font-extrabold flex items-center gap-1">
          <PencilLine />
          BlogA
        </div>
        <div className="flex items-center gap-12 text-lg font-semibold">
          <span className="hover:text-[#11C1D4] cursor-pointer">Home</span>
          <span className="hover:text-[#11C1D4] cursor-pointer">
            NewsLetter
          </span>
          <span className="hover:text-[#11C1D4] cursor-pointer">About</span>
          <span className="hover:text-[#11C1D4] cursor-pointer">Contact</span>
        </div>
        <div className="flex gap-5 ">
          <button className="bg-[#11C1D4] hover:bg-[#119ad4] group flex rounded-xl p-2 px-3 items-center text-white cursor-pointer font-semibold">
            Sign-Up
          </button>
          <button className="text-[#11C1D4] cursor-pointer font-semibold">
            LogIn
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
