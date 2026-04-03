import { Award, Clock3, Infinity as InfinityIcon, UserCheck } from "lucide-react";

const features = [
  {
    title: "Expert Instructors",
    description:
      "Courses are created and taught by experienced professionals.",
    icon: UserCheck,
  },
  {
    title: "Flexible Learning",
    description:
      "Students can learn anytime and anywhere at their own pace.",
    icon: Clock3,
  },
  {
    title: "Lifetime Access",
    description: "Enrolled courses remain accessible forever.",
    icon: InfinityIcon,
  },
  {
    title: "Certificates",
    description:
      "Students receive certificates after completing courses.",
    icon: Award,
  },
];

const WhyChoose = () => {
  return (
    <section className="bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Why Choose EduSphere
          </h2>
          <p className="mt-3 text-base leading-relaxed text-gray-600">
            Platform features built to make learning more flexible, effective,
            and career-focused.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-800">
                  <Icon size={20} />
                </div>

                <h3 className="text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
