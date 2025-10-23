import { LeaderBoard } from "./LeaderBoard";
import NearByCourts from "./NearByCourts";
import PingPong from "./PingPong";
import QuickActions from "./QuickActions";
import Stats from "./Stats";
import { UpcomingEvents } from "./UpcomingEvents";

export default function DashboardMain() {
  return (
    <main className="flex-1 p-6 flex flex-col xl:flex-row gap-6 ">
      {/* Left Side */}
      <div className="flex-1 flex flex-col gap-6">
        <QuickActions />
        <PingPong />
        <Stats />
      </div>

      {/* Right Side Widgets */}
      <aside className="w-full xl:w-80 flex flex-col gap-6">
        <LeaderBoard />
        <UpcomingEvents />
        <NearByCourts />
      </aside>
    </main>
  );
}
