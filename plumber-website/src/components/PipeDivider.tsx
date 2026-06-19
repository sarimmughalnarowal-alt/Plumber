export default function PipeDivider({
  label,
  flip = false,
}: {
  label?: string;
  flip?: boolean;
}) {
  return (
    <div className="relative flex items-center justify-center py-2" aria-hidden="true">
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className={`h-10 w-full text-navy/15 ${flip ? "rotate-180" : ""}`}
        fill="none"
      >
        <path
          d="M0 30 H520 C540 30 540 10 560 10 H640 C660 10 660 50 680 50 H1200"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="2 10"
          strokeLinecap="round"
        />
        <circle cx="560" cy="10" r="5" fill="currentColor" className="text-amber" />
        <circle cx="680" cy="50" r="5" fill="currentColor" className="text-amber" />
      </svg>
      {label && (
        <span className="absolute rounded-full border border-navy/10 bg-mist px-4 py-1 font-display text-[11px] font-bold uppercase tracking-widest text-navy/50">
          {label}
        </span>
      )}
    </div>
  );
}
