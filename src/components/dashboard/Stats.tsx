import { Calendar, Gamepad2, Gift } from "lucide-react";

function Stats() {
  return (
    <div className="bg-[#161616] rounded-2xl p-6 shadow-lg border border-gray-500 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Left Side - List Stats */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between bg-[#1b1b1b] p-4 rounded-xl border border-gray-500">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-green-700">
              <Gamepad2 size={18} className="text-green-400" />
            </div>
            <span className="text-gray-300 text-sm">Total Matches</span>
          </div>
          <p className="text-lg font-bold text-green-400">250</p>
        </div>

        <div className="flex items-center justify-between bg-[#1b1b1b] p-4 rounded-xl border border-gray-500">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-purple-700">
              <Calendar size={18} className="text-purple-400" />
            </div>
            <span className="text-gray-300 text-sm">Events Attended</span>
          </div>
          <p className="text-lg font-bold text-purple-400">80</p>
        </div>

        <div className="flex items-center justify-between bg-[#1b1b1b] p-4 rounded-xl border border-gray-500">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-pink-700">
              <Gift size={18} className="text-pink-400" />
            </div>
            <span className="text-gray-300 text-sm">Rewards</span>
          </div>
          <p className="text-lg font-bold text-pink-400">15</p>
        </div>
      </div>

      {/* Right Side - Circular Progress */}
      <div className="flex flex-col items-center justify-center bg-[#1b1b1b] rounded-2xl p-6 border border-gray-500">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background Circle */}
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="#333"
              strokeWidth="10"
              fill="none"
            />
            {/* Progress Circle */}
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="url(#gradient)"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 56}
              strokeDashoffset={2 * Math.PI * 56 * (1 - 100 / 100)} // % progress
            />
            {/* Gradient for Neon Glow */}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
          {/* Number in center */}
          <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-purple-400">
            100
          </span>
        </div>
        <div className="flex items-center justify-between mt-3 text-gray-300 bg-[#1b1b1b] py-2 px-4 rounded-full border border-gray-500">
          Pickles
        </div>
      </div>
    </div>
  );
}

export default Stats;
