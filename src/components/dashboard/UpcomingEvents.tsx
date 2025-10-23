import { Events } from "./constants";

export const UpcomingEvents = () => {
  return (
    <div className="bg-[#161616] border border-gray-500 rounded-xl p-6 ">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Upcoming Events</h3>
        <a href="#" className="text-xs text-primary hover:underline">
          See more
        </a>
      </div>

      <div className="space-y-4">
        {Events.map((event, i) => (
          <div key={i} className="flex items-center gap-3  cursor-pointer">
            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-transparent group-hover:ring-primary/50 transition-all">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0 text-start">
              <p className="text-sm text-white truncate transition-colors">
                {event.title}
              </p>
            </div>
            <div className="flex -space-x-2">
              {Array.from({ length: event.participants }).map((_, j) => (
                <div
                  key={j}
                  className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 border-2 border-card"
                ></div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
