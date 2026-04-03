import {
  Code2,
  Database,
  Palette,
  Brain,
  Megaphone,
  Shield,
} from "lucide-react";

const categoryList = [
  {
    title: "Web Development",
    description: "Frontend, backend, and full-stack development paths.",
    icon: Code2,
  },
  {
    title: "Data Science",
    description: "Analytics, machine learning, and data storytelling.",
    icon: Database,
  },
  {
    title: "UI/UX Design",
    description: "Design systems, prototyping, and user research.",
    icon: Palette,
  },
  {
    title: "Artificial Intelligence",
    description: "AI foundations, practical models, and applications.",
    icon: Brain,
  },
  {
    title: "Digital Marketing",
    description: "SEO, content strategy, and performance campaigns.",
    icon: Megaphone,
  },
  {
    title: "Cyber Security",
    description: "Security essentials, defense techniques, and risk control.",
    icon: Shield,
  },
];

const Categories = () => {
  return (
    <section className="bg-white px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Explore Top Categories
          </h2>
          <p className="mt-3 max-w-2xl text-base text-gray-600">
            Show course domains.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categoryList.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-800">
                  <Icon size={22} />
                </div>

                <h3 className="text-xl font-semibold text-gray-900">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {category.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
