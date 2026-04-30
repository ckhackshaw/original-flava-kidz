import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-zinc-900 px-6 pb-14 pt-10 text-white sm:px-10 lg:px-16">
      <div className="absolute inset-0 -z-10 bg-black/40" />
      <div className="flex w-full justify-center sm:-mt-10 -mt-6 lg:-mt-16 items-center">
        <div className=" bg-sky-400 pt-4">
          <Image
            src="/FLAVA KIDS LOGO.png"
            alt="Hero Image"
            objectFit="cover"
            width={145}
            height={123}
          />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl py-12">
          Caribbean Cooking Classes For Kids + Parents
        </h1>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button className="rounded-xl bg-lime-300 px-6 py-3 text-base font-bold text-zinc-900 transition hover:bg-lime-200">
            Buy tickets
          </button>
          <button className="rounded-xl border border-white/80 bg-white/10 px-6 py-3 text-base font-bold text-white transition hover:bg-white/20">
            Find out more
          </button>
        </div>
      </div>
    </section>
  );
}
