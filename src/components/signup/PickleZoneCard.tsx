import { Popsicle } from "lucide-react";

export default function PickleZoneCard() {
  return (
    <div className="relative w-[91vw]  h-[91vw] sm:w-lg sm:h-[525px] rounded-xl overflow-hidden bg-black">
      <img
        src={"/banner.png"}
        alt="Tennis"
        className="absolute inset-0 opacity-60 border w-full h-full border-gray-300 rounded-2xl object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>

      <div className="relative z-10 flex flex-col justify-between h-full p-5 text-white">
        <div className="flex items-center mb-3 gap-1">
          <Popsicle className="rotate-90 border-2 rounded-md p-0.5" />
          <span className="text-base font-semibold tracking-wide">
            PICKLEZONE
          </span>
        </div>
        <div className="flex flex-col text-start">
          <h2 className="whitespace-break-spaces text-lg font-semibold">
            Connect with Community Play & Earn Rewards
          </h2>
          <p className="text-xs text-gray-300">
            Join a global network of players, improve your skills, and earn
            exclusive rewards while playing the game you love.
          </p>
        </div>
      </div>
    </div>
  );
}
