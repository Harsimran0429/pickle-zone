import { Popsicle } from "lucide-react";
import { Button } from "../ui/button";
import { NavItems } from "./constants";
import type { NavItemType } from "./types";

export default function Sidebar() {
  return (
    <div className="hidden md:flex flex-col w-20 lg:w-64 bg-[#0f0f0f] text-white p-4 border-r border-gray-800 ">
      {/* Logo */}
      <div className="text-xl text-center font-bold text-white mb-8 ">
        <div className="flex items-center justify-center lg:justify-start lg:px-4 gap-2 pt-5 ">
          <Popsicle className="rotate-90 border-2 rounded-md p-0.5" />
          <span className="hidden lg:block font-bold tracking-wide">PICKLEZONE</span>
        </div>
      </div>

      <div className="flex flex-col justify-between h-full">
        {/* Nav Items */}
        <nav className="flex flex-col gap-3">
          {NavItems.map((item: NavItemType) => (
            <Button
              key={item.label}
              className="flex items-center justify-start gap-3 p-3 !bg-transparent hover:bg-[#1d1d1d] rounded-xl transition-all"
            >
              {item.icon}
              <span className="hidden lg:block text-sm">{item.label}</span>
            </Button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="pt-6 border-t border-gray-700">
          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/40"
              alt="User"
              className="rounded-full w-10 h-10"
            />
            <div className="hidden lg:block text-start">
              <p className="font-medium">John</p>
              <p className="text-xs text-gray-400">Level: Beginner</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
