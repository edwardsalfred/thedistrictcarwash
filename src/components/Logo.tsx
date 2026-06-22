type Props = {
  className?: string;
  /**
   * "default" = light backgrounds. Renders the logo in its brand colors.
   * "light"   = dark backgrounds. Inverts the logo to a clean white
   *             silhouette + drop-shadow so the dark text doesn't
   *             disappear into video footage or dark ink fills.
   */
  variant?: "default" | "light";
};

export function Logo({ className = "h-10", variant = "default" }: Props) {
  const isLight = variant === "light";
  return (
    <img
      src="/newdistrictlogo2.png"
      alt="The District Hand Car Wash"
      className={`${className} w-auto object-contain`}
      style={
        isLight
          ? {
              filter:
                "brightness(0) invert(1) drop-shadow(0 2px 6px rgba(0,0,0,0.35))",
            }
          : undefined
      }
    />
  );
}
