import { Badge } from "../../components/ui/badge";
import { TrendingUp } from "lucide-react";
import { Leaders } from "./constants";

export const LeaderBoard = () => {
  return (
    <div className="bg-[#161616] border border-gray-500 rounded-xl p-6">
      <div className="flex flex-col  text-start mb-6">
        <h3 className="text-base font-semibold text-white">
          Weekly Leaderboard
        </h3>
        <p className="text-xs text-gray-400">You can check the leaderboad</p>
      </div>

      <div className="space-y-4">
        {Leaders.map((leader, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-transparent group-hover:ring-primary/50 transition-all">
              <img
                src={leader.image}
                alt={leader.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0 text-start">
              <p className="font-medium text-white truncate">{leader.name}</p>
              <p className="text-xs text-muted-foreground">{leader.score}</p>
            </div>
            <Badge
              variant="secondary"
              className="bg-accent/10 text-accent border-accent/20"
            >
              <TrendingUp className="w-3 h-3 mr-1" />
              {leader.status}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
};
