import EllipseHeader from "./EllipseHeader";

const steps = [
  "Book your tickets online",
  "We send you info plus ask for allergies",
  "Everything provided, just bring you",
  "90 minute cooking class",
  "Leave with confidence",
];

export default function HowItWorksSection() {
  return (
    <section
      className="bg-zinc-100 bg-size-[100%_100%] bg-no-repeat px-6 pt-16 pb-24 sm:px-10 lg:px-16"
      style={{ backgroundImage: "url('/section-bg-3.png')" }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-12 flex justify-center">
          <EllipseHeader color="white" className="text-white">
            How It Works
          </EllipseHeader>
        </div>

        <ol className="flex items-center justify-center gap-0 md:gap-1">
          {steps.map((step, index) => (
            <li
              key={step}
              className="flex items-center justify-center gap-0 md:gap-1"
            >
              <div className="flex h-36 w-36 items-center justify-center rounded-full bg-white p-5 text-center text-sm font-black leading-tight text-sky-600">
                {step}
              </div>
              {index < steps.length - 1 ? (
                <span className="hidden text-2xl font-bold text-white md:inline">
                  →
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
