import { brand } from "@/lib/brand";

interface LogoMarkProps {
  /** Show the registration-mark square block next to the wordmark. */
  withSquares?: boolean;
  className?: string;
}

// Wordmark + a block of registration-mark squares, recolored for the studio.
// Reused in the nav and footer.
export function LogoMark({ withSquares = true, className = "" }: LogoMarkProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="font-display text-[1.6rem] font-medium leading-none tracking-tightest text-ink">
        {brand.name}
        <span className="text-terracotta">.</span>
      </span>
      {withSquares && (
        <span className="grid grid-cols-3 gap-px" aria-hidden="true">
          <span className="h-3.5 w-3.5 bg-terracotta" />
          <span className="h-3.5 w-3.5 bg-blush" />
          <span className="h-3.5 w-3.5 bg-sand" />
        </span>
      )}
    </div>
  );
}
