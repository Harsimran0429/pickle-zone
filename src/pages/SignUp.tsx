import PickleZoneCard from "../components/signup/PickleZoneCard";
import SignupForm from "../components/signup/Form";

export default function Signup() {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-6 bg-[#0d0d0d] text-white p-6 w-full min-h-screen">
        <PickleZoneCard />
        <SignupForm />
    </div>
  );
}
