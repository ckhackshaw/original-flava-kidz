import PlaceholderImage from "./PlaceholderImage";

export default function IntroVideoSection() {
  return (
    <section
      className="bg-zinc-100 bg-size-[100%_100%] bg-no-repeat px-6 pt-14 pb-24 sm:px-10 lg:px-16"
      style={{ backgroundImage: "url('/section-bg-1.png')" }}
    >
      <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-2 lg:items-center">
        <PlaceholderImage label="Video" className="h-64 w-full rounded-xl" />
        <div className="text-white">
          <h2 className="text-3xl font-black leading-tight">
            Brought to you by the award-winning Original Flava brothers
          </h2>
          <p className="mt-5 text-sm leading-7 text-black">
            As fathers, we have seen how cooking builds confidence, connection,
            and real quality time at home and happiness is brought us cooking
            with our Mum and Nan growing up.
          </p>
          <p className="mt-3 text-sm leading-7 text-black">
            Join us as we help to share the joy of Caribbean cooking to the next
            generation.
          </p>
          <p className="mt-5 text-2xl" style={{ fontFamily: "cursive" }}>
            Craig & Shaun
          </p>
        </div>
      </div>
    </section>
  );
}
