import { PhoneFrame, Disclaimer } from "@/components/app-shell";
import { BottomNav } from "@/components/bottom-nav";
import { Profile } from "@/components/profile";

export default function ProfilePage() {
  return <PhoneFrame><Profile/><Disclaimer/><BottomNav/></PhoneFrame>;
}
