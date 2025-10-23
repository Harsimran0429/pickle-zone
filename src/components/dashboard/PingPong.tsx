import { Flame, ThumbsUp } from "lucide-react";
import { Button } from "../ui/button";
import { PingPongAvtars } from "./constants";

function PingPong() {
  return (
    <div className="relative rounded-3xl overflow-hidden shadow-lg group border border-gray-600 w-full max-w-[520px] sm:max-w-[650px] md:max-w-[750px] lg:max-w-full mx-auto">
      {/* Background Image */}
      <img
        src={"/ping-pong2.jpg"}
        alt={"Ping Pong"}
        className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent p-4 sm:p-6 md:p-8 flex flex-col justify-between text-white">
        {/* Tag */}
        <Button
          className="inline-flex items-center gap-1 !bg-purple-600/80 px-3 py-1 rounded-full text-xs sm:text-sm font-semibold backdrop-blur-sm w-fit"
          size="sm"
        >
          <Flame className="h-3 w-3 sm:h-4 sm:w-4" />
          <span>Popular</span>
        </Button>

        {/* Content */}
        <div className="text-start mt-4 sm:mt-8">
          <h3 className="text-2xl sm:text-3xl font-bold mb-2">Ping Pong</h3>
          <p className="text-gray-300 text-xs sm:text-sm md:text-base max-w-md leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna.
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-start mt-4 sm:mt-6 flex-wrap gap-3">
          {/* Avatars */}
          <div className="flex -space-x-2">
            {PingPongAvtars.map((src, index) => (
              <img
                key={index}
                src={src}
                alt={`Avatar ${index + 1}`}
                className="inline-block h-8 w-8 sm:h-9 sm:w-9 rounded-full border border-white object-cover"
              />
            ))}
          </div>

          {/* Reviews Button */}
          <Button className="!bg-purple-600 px-3 sm:px-4 py-2 rounded-full font-semibold text-xs sm:text-sm hover:scale-105 transition-transform duration-200 flex items-center gap-1 sm:gap-2">
            <ThumbsUp className="h-4 w-4 sm:h-5 sm:w-5" fill="white" />
            <span>+98 Reviews</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default PingPong;
