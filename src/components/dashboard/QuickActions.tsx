"use client";

import { quickActions } from "./constants";

export default function QuickActions() {
  return (
    <div className="relative w-full rounded-4xl overflow-hidden border border-gray-400  shadow-xl">
      <div className="relative rounded-3xl overflow-hidden">
        <img
          src="/ball.jpg"
          alt="tennis background"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative flex flex-col items-center justify-start gap-6 p-6 rounded-3xl ">
          <h2 className="text-white text-start text-lg font-semibold w-full md:mr-4 px-3">
            Quick Actions
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 w-full">
            {quickActions?.map((action, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-4 w-full md:w-auto p-4 border border-gray-400 rounded-3xl cursor-pointer bg-gradient-to-br ${action.color} backdrop-blur-sm hover:bg-opacity-60 transition-all duration-300`}
              >
                <div className="flex items-center justify-center  ">
                  {action.icon}
                </div>
                <div className="flex flex-col text-white">
                  <span className="font-semibold text-base">
                    {action.title}
                  </span>
                  <span className="text-xs text-gray-300">
                    {action.subtitle}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
