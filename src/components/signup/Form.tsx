import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Separator } from "../ui/separator";
import {
  inputFields,
  passwordFields,
  socialButtons,
} from "./constants";
import type { TInputFields, TSocialButtons } from "./types";

export default function SignupForm() {
  return (
    <form className="p-6  w-full max-w-md space-y-6">
      <h2 className="text-2xl font-semibold text-left mb-1">
        Get Started Now!
      </h2>
      <p className="text-left text-gray-400 text-xs mb-4 md:text-nowrap">
        Welcome to Picklezone. Create your account to start your experience.
      </p>

      {inputFields.map((field: TInputFields, idx: number) => (
        <Input
          key={field.type + idx}
          placeholder={field.placeholder}
          type={field.type}
          className="bg-[#1a1a1a] border-gray-500 text-white"
        />
      ))}
      <div className="grid grid-cols-2 gap-2">
        {passwordFields.map((field: TInputFields, idx:number) => (
          <Input
            key={field.type + idx}
            placeholder={field.placeholder}
            type={field.type}
            className="bg-[#1a1a1a] border-gray-500 text-white"
          />
        ))}
      </div>

      <div className="flex items-center gap-1">
        <Input type="checkbox" id="agree" className="w-4 h-4" />
        <label htmlFor="agree" className="text-gray-400 text-xs md:text-nowrap">
          I have read and agree to Terms of Service & Privacy Policy
        </label>
      </div>

      <Button type="submit" className="w-full bg-white text-gray-800">
        Sign Up
      </Button>

      <div className="flex items-center gap-3 text-xs text-gray-400 mt-2">
        <Separator className="flex-1" />
        <span className="shrink-0">Or signup with</span>
        <Separator className="flex-1" />
      </div>

      <div className="flex justify-center gap-3">
        {socialButtons.map((btn: TSocialButtons, idx: number) => (
          <Button
            key={btn.label + idx}
            type="button"
            size="icon-lg"
            aria-label={`Continue with ${btn.label}`}
            className={`!rounded-full ${btn.bgClass}`}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              {btn.icon}
            </svg>
          </Button>
        ))}
      </div>
      <p className="text-center text-xs text-gray-500 mt-4">
        Already have an account?{" "}
        <span className="text-white cursor-pointer">Login</span>
      </p>
    </form>
  );
}
