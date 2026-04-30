import { ReactNode } from "react";

type EllipseHeaderProps = {
  children: ReactNode;
  color: "red" | "white";
  className?: string;
};

const ellipseByColor = {
  red: "/red_ellipse.svg",
  white: "/white_ellipse.svg",
} as const;

export default function EllipseHeader({
  children,
  color,
  className,
}: EllipseHeaderProps) {
  return (
    <span
      className={`inline-flex bg-center bg-no-repeat bg-contain px-8 py-3 text-lg font-extrabold uppercase tracking-wide sm:px-12 ${className ?? ""}`}
      style={{ backgroundImage: `url(${ellipseByColor[color]})` }}
    >
      {children}
    </span>
  );
}
