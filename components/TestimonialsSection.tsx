import Image from "next/image";
import EllipseHeader from "./EllipseHeader";

const testimonials = [
  {
    name: "Andi Antennae",
    role: "Director of Air Logistics",
    body: "Your expectations will fly sky high with this workshop. The user experience was simply fantastic and I will be back again.",
  },
  {
    name: "Sally Spiracle",
    role: "Nest Founder",
    body: "When we began building this colony, I was skeptical about how we could make sure the right bugs would join in. This exceeded expectations.",
  },
  {
    name: "Dev Doodlebug",
    role: "Life Cycle Manager",
    body: "Namedly's tools for managing our identity through many stages of development are top notch. We were truly impressed.",
  },
  {
    name: "Wanda Wingleton",
    role: "Nectar Marketing",
    body: "In the garden of life, some things are just very sweet. This made it so easy to find the flowers we needed in our busy summer season.",
  },
  {
    name: "Carl Caterpillar",
    role: "Head of Growth",
    body: "I have been transformed completely. I would not use any other service.",
  },
  {
    name: "Sophia Segment",
    role: "CIO",
    body: "As Chief Insect Officer it is my job to make sure all bugs feel represented. This experience exceeded all my expectations.",
  },
  {
    name: "Ciara Chrysalis",
    role: "Emergent Products",
    body: "It is a delicate time when butterflies emerge. They are searching for their place among the leaves, and this is where support arrived.",
  },
];

type Testimonial = (typeof testimonials)[number];
type ColumnItem = Testimonial & { originalIndex: number };

const columnPattern = [0, 1, 2, 1] as const;

export default function TestimonialsSection() {
  const testimonialColumns: ColumnItem[][] = [[], [], []];

  testimonials.forEach((item, originalIndex) => {
    const columnIndex = columnPattern[originalIndex % columnPattern.length];

    testimonialColumns[columnIndex].push({
      ...item,
      originalIndex,
    });
  });

  return (
    <section className="bg-zinc-100 px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-12 flex justify-center">
          <EllipseHeader color="red" className="text-sky-500">
            What People Said
          </EllipseHeader>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonialColumns.map((column, columnIndex) => (
            <div key={`column-${columnIndex}`} className="space-y-6">
              {column.map((item) => (
                <article
                  key={`${item.name}-${item.originalIndex}`}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={`/image_${(item.originalIndex % 7) + 1}.png`}
                      alt={`${item.name} avatar`}
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-lg font-extrabold text-zinc-900">
                        {item.name}
                      </h3>
                      <p className="text-sm text-zinc-500">{item.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-zinc-700">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
