import React from "react";
import Image from "next/image";
import TreeLogoSvg from "./TreeLogoSvg";

interface LinkButtonProps {
  text: string;
  href: string;
  imgSrc?: string;
  color?: string;
  icon?: React.ReactNode;
  secondaryIcon?: React.ReactNode;
  variant?: "linkedin" | "github" | "twitter" | "bluesky" | "email";
}

const variantFillMap = {
  linkedin: "var(--social-linkedin)",
  github: "var(--social-github)",
  twitter: "var(--social-twitter)",
  bluesky: "var(--social-bluesky)",
  email: "var(--social-email)",
  default: "var(--accent-radial)",
} as const;

const BASE_BUTTON_CLASSES =
  "group relative isolate min-h-[3.25rem] w-full overflow-hidden rounded-[12px] border border-border-default bg-surface-2 px-5 py-2.5 font-sans text-[1.03125rem] font-semibold text-foreground no-underline [-webkit-tap-highlight-color:transparent] transition-[transform,color,border-color] duration-300 ease-out hover:border-[var(--social-hover-border)] hover:text-[var(--social-on-fill)] focus-visible:border-[var(--social-hover-border)] focus-visible:text-[var(--social-on-fill)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring-focus active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100";

const ICON_WRAPPER_CLASSES =
  "inline-flex shrink-0 items-center text-accent transition-colors duration-300 delay-75 ease-out group-hover:text-[var(--social-on-fill)] group-focus-visible:text-[var(--social-on-fill)] motion-reduce:transition-none";

const LABEL_CLASSES =
  "relative z-10 transition-colors duration-300 delay-75 ease-out motion-reduce:transition-none";

const LinkButton: React.FC<LinkButtonProps> = ({
  text,
  href,
  imgSrc,
  color,
  icon,
  secondaryIcon,
  variant,
}) => {
  const brandFill = color || variantFillMap[variant ?? "default"];
  const isMailto = href.startsWith("mailto:");
  const linkAttrs = isMailto
    ? {}
    : { target: "_blank", rel: "me noopener noreferrer" };

  let iconToShow: React.ReactNode;
  if (icon) {
    iconToShow = (
      <span aria-hidden="true" className={ICON_WRAPPER_CLASSES}>
        {icon}
      </span>
    );
  } else if (imgSrc) {
    iconToShow = (
      <Image
        src={imgSrc}
        alt=""
        width={24}
        height={24}
        className="rounded-full"
      />
    );
  } else {
    iconToShow = (
      <span aria-hidden="true" className={ICON_WRAPPER_CLASSES}>
        <TreeLogoSvg width={24} height={24} />
      </span>
    );
  }

  if (variant === "twitter" && secondaryIcon) {
    return (
      <a
        href={href}
        {...linkAttrs}
        aria-label={text}
        className={`${BASE_BUTTON_CLASSES} grid grid-cols-[1fr_auto_1fr] items-center gap-2.5`}
      >
        <span
          aria-hidden="true"
          className="twitter-split-left pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <span className="absolute left-1/2 top-1/2 aspect-square w-[106%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[var(--social-twitter)] transition-transform duration-[600ms] ease-out group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none" />
        </span>
        <span
          aria-hidden="true"
          className="twitter-split-right pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <span className="absolute left-1/2 top-1/2 aspect-square w-[106%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[var(--social-x)] transition-transform duration-[600ms] ease-out group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none" />
        </span>

        <span className={`${LABEL_CLASSES} flex items-center justify-end gap-2`}>
          {iconToShow}
          <span>Twitter</span>
        </span>
        <span
          aria-hidden="true"
          className="relative z-10 font-mono text-sm font-normal text-muted transition-colors duration-300 delay-75 ease-out group-hover:text-[var(--social-on-fill)] group-focus-visible:text-[var(--social-on-fill)] motion-reduce:transition-none"
        >
          /
        </span>
        <span className={`${LABEL_CLASSES} flex items-center justify-start gap-2`}>
          <span>X</span>
          <span aria-hidden="true" className={ICON_WRAPPER_CLASSES}>
            {secondaryIcon}
          </span>
        </span>
      </a>
    );
  }

  return (
    <a
      href={href}
      {...linkAttrs}
      className={`${BASE_BUTTON_CLASSES} flex items-center justify-center gap-3`}
      style={{ "--brand-fill": brandFill } as React.CSSProperties}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[106%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[var(--brand-fill)] transition-transform duration-[600ms] ease-out group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none"
      />
      {iconToShow}
      <span className={LABEL_CLASSES}>{text}</span>
    </a>
  );
};

export default LinkButton;
