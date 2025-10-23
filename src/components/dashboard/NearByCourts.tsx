import { Courts } from "./constants";

function NearByCourts() {
  return (
    <div className="bg-[#161616] border border-gray-500 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Nearby Courts</h3>
        <a href="#" className="text-xs text-primary hover:underline">
          Find more
        </a>
      </div>

      <div className="space-y-4">
        {Courts.map((court, i) => (
          <div key={i} className="flex items-center gap-3 group cursor-pointer">
            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-transparent group-hover:ring-primary/50 transition-all">
              <img
                src={court.image}
                alt={court.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0 text-start">
              <p className="text-sm text-white truncate transition-colors">
                {court.title}
              </p>
              <p className="text-xs text-muted-foreground">{court.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NearByCourts;
