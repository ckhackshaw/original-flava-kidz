import Image from "next/image";

type PlaceholderImageProps = {
  label: string;
  className?: string;
  priority?: boolean;
};

export default function PlaceholderImage({
  label,
  className,
  priority = false,
}: PlaceholderImageProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-black/90 ${className ?? ""}`}
      aria-label={`${label} placeholder image`}
      role="img"
    >
      <Image
        src="/next.svg"
        alt=""
        width={140}
        height={28}
        priority={priority}
        className="absolute left-4 top-4 h-6 w-auto opacity-60"
      />
      <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-lg font-extrabold uppercase tracking-wide text-white">
        {label}
      </div>
    </div>
  );
}
