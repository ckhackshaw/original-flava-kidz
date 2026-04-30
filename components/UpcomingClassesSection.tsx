import EllipseHeader from "./EllipseHeader";
import PlaceholderImage from "./PlaceholderImage";

const classes = [1, 2, 3];

export default function UpcomingClassesSection() {
  return (
    <section className="bg-zinc-100 px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 flex justify-center">
          <EllipseHeader color="red" className="text-sky-500">
            Upcoming Classes
          </EllipseHeader>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {classes.map((item) => (
            <article
              key={item}
              className="flex flex-col items-center text-center"
            >
              <PlaceholderImage
                label={`Class ${item}`}
                className="h-56 w-full max-w-xs rounded-lg"
              />
              <p className="mt-4 text-xl font-black text-zinc-900">
                30 May | London
              </p>
              <button className="mt-4 rounded-lg bg-lime-300 px-5 py-2 text-sm font-bold text-zinc-900 transition hover:bg-lime-200">
                Buy tickets
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
