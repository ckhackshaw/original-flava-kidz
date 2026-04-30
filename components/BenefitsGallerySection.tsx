import EllipseHeader from "./EllipseHeader";
import Image from "next/image";

const items = [
  "Builds confidence + cooking skills",
  "Strengthens family bonding",
  "Celebrates Caribbean culture",
  "Encourages independence",
  "Creates lasting memories",
];

export default function BenefitsGallerySection() {
  return (
    <section
      className="bg-zinc-100 bg-size-[100%_100%] bg-no-repeat px-6 pt-14 pb-24 sm:px-10 lg:px-16"
      style={{ backgroundImage: "url('/section-bg-2.png')" }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-8 flex justify-center">
          <EllipseHeader color="white" className="text-white">
            More Than Just Cooking
          </EllipseHeader>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, index) => (
            <div
              key={item}
              className="relative overflow-hidden rounded-lg"
              style={{ width: "100%", height: 240 }}
            >
              <Image
                src={`/cooking_${index + 1}.png`}
                alt={item}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 p-3">
                <p className="text-center text-sm font-bold leading-snug text-white drop-shadow">
                  {item}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
