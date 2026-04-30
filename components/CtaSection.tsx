export default function CtaSection() {
  return (
    <section className="bg-zinc-100 px-6 py-14 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-6xl rounded-3xl bg-lime-300 px-6 py-8 sm:px-10">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button className="rounded-xl bg-sky-500 px-10 py-4 text-base font-bold text-white transition hover:bg-sky-600">
            Buy tickets
          </button>
          <button className="rounded-xl bg-black px-10 py-4 text-base font-bold text-white transition hover:bg-zinc-800">
            Contact us
          </button>
        </div>
      </div>
    </section>
  );
}
