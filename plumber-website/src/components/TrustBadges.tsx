import { FiShield, FiClock, FiAward, FiCheckCircle } from "react-icons/fi";

const BADGES = [
  { icon: FiShield, label: "Licensed & Insured" },
  { icon: FiAward, label: "WSIB Covered" },
  { icon: FiClock, label: "24/7 Emergency" },
  { icon: FiCheckCircle, label: "Workmanship Guaranteed" },
];

export default function TrustBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:justify-start">
      {BADGES.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-2 text-white/90">
          <Icon className="h-5 w-5 text-amber" />
          <span className="font-body text-sm font-medium">{label}</span>
        </div>
      ))}
    </div>
  );
}
