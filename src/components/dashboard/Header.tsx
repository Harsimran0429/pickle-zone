import {
  Badge,
  Bell,
  Crown,
  MessageSquare,
  Search,
  Trophy,
} from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export default function Header() {
  return (
    <header className="flex justify-between items-center p-2.5 bg-[#131313] shadow-sm">
      <div className="flex flex-col">
        <h2 className="text-lg md:text-xl font-semibold text-start">
          Good Morning, John
        </h2>
        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Crown className="w-4 h-4 text-accent" />0 Pickles
          </span>
          <span className="flex items-center gap-1">
            <Trophy className="w-4 h-4 text-accent" />0 Wins
          </span>
          <span className="flex items-center gap-1">
            <Badge className="w-4 h-4 text-accent" />
            Level Beginner
          </span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative w-80 hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search"
            className="pl-10 bg-[#1b1b1b] text-white border border-gray-400 rounded-xl"
          />
        </div>
        <Button className="relative p-2 rounded-full !bg-primary transition-colors" size={"icon-lg"}>
          <MessageSquare className="w-5 h-5 text-white" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-gray-400 rounded-full"></span>
        </Button>
        <Button className="relative p-2 rounded-full !bg-primary transition-colors" size={"icon-lg"}>
          <Bell className="w-5 h-5 text-white" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-gray-400 rounded-full"></span>
        </Button>
      </div>
      {/* <Input
        type="text"
        placeholder="Search..."
        className="bg-[#1b1b1b] text-white border border-gray-400 px-4 py-2 rounded-xl outline-none w-40 md:w-60"
      /> */}
    </header>
  );
}
