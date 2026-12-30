import * as React from "react";
import { cn } from "@/src/lib/utils";
import { ArrowRight } from "lucide-react";

export interface DestinationCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  location: string;
  flag?: string;
  stats?: string;
  tagline?: string;
  description?: string;
  logoUrl?: string;
  logoAlt?: string;
  ctaLabel?: string;
  href: string;
  themeColor: string; // e.g., "200 72% 24%" for a deep ocean blue
  onCardClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const DestinationCard = React.forwardRef<HTMLDivElement, DestinationCardProps>(
  (
    {
      className,
      imageUrl,
      location,
      flag,
      stats,
      tagline,
      description,
      logoUrl,
      logoAlt,
      ctaLabel = "Explore Now",
      href,
      themeColor,
      onCardClick,
      ...props
    },
    ref
  ) => {
    return (
      // The 'group' class enables hover effects on child elements
      <div
        ref={ref}
        style={
          {
            "--theme-color": themeColor,
          } as React.CSSProperties
        }
        className={cn("group w-full h-full", className)}
        {...props}
      >
        <a
          href={href}
          onClick={onCardClick}
          className="relative block w-full h-full rounded-2xl overflow-hidden shadow-lg
                     transition-all duration-500 ease-in-out
                     group-hover:scale-[1.03] group-hover:shadow-[0_0_60px_-15px_hsl(var(--theme-color)/0.65)]
                     focus:outline-none focus-visible:ring-2 focus-visible:ring-[#29abe2] focus-visible:ring-offset-4"
          aria-label={`Explore ${location}`}
          style={{
            boxShadow: `0 0 40px -15px hsl(var(--theme-color) / 0.5)`,
          }}
        >
          {/* Background Image with Parallax Zoom */}
          <div
            className="absolute inset-0 bg-cover bg-center
                       transition-transform duration-500 ease-in-out group-hover:scale-110"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />

          {/* Subtle Top Vignette for Logo Readability */}
          <div
            className="absolute inset-x-0 top-0 h-32 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(7, 11, 20, 0.45), transparent)",
            }}
          />

          {/* Themed Gradient Overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to top, hsl(var(--theme-color) / 0.96) 0%, hsl(var(--theme-color) / 0.84) 38%, hsl(var(--theme-color) / 0.35) 64%, transparent 82%)`,
            }}
          />

          {/* Content */}
          <div className="relative flex flex-col justify-between h-full p-6 sm:p-7 text-white">
            {/* Top Brand Logo Pill */}
            <div className="flex items-start justify-between">
              {logoUrl ? (
                <div className="inline-flex items-center bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-md border border-white/80 transition-transform duration-300 group-hover:scale-[1.02]">
                  <img
                    src={logoUrl}
                    alt={logoAlt || location}
                    className="h-7 sm:h-8 w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <div />
              )}
            </div>

            {/* Bottom Copy + CTA */}
            <div className="mt-auto">
              {tagline ? (
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
                  {tagline}
                </h3>
              ) : (
                <h3 className="text-3xl font-bold tracking-tight">
                  {location}{" "}
                  {flag && <span className="text-2xl ml-1">{flag}</span>}
                </h3>
              )}

              {description ? (
                <p className="text-sm text-white/85 mt-2.5 font-normal leading-relaxed">
                  {description}
                </p>
              ) : stats ? (
                <p className="text-sm text-white/80 mt-1 font-medium">{stats}</p>
              ) : null}

              {/* CTA Button */}
              <div
                className="mt-6 flex items-center justify-between bg-[hsl(var(--theme-color)/0.35)] backdrop-blur-md border border-white/25
                           rounded-xl px-4 py-3.5
                           transition-all duration-300
                           group-hover:bg-white/20 group-hover:border-white/50"
              >
                <span className="text-sm font-semibold tracking-wide">
                  {ctaLabel}
                </span>
                <ArrowRight className="h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </a>
      </div>
    );
  }
);
DestinationCard.displayName = "DestinationCard";

export { DestinationCard };
