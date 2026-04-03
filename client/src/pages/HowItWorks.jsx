import { useState } from "react";

const steps = [
  {
    id: 1,
    title: "Create Account",
    description:
      "Sign up and create your free account to access thousands of courses.",
    points: ["Register with Email / Google", "Create profile", "Verify email"],
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216",
  },
  {
    id: 2,
    title: "Browse Courses",
    description:
      "Explore categories and find the right course with smart discovery tools.",
    points: [
      "Web Development, Data Science, AI, Cyber Security",
      "Search and filter by category",
      "Check ratings and course details",
    ],
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },
  {
    id: 3,
    title: "Enroll in Course",
    description:
      "Choose a course, review the details, and enroll in one click.",
    points: [
      "Open course page",
      "Read description and outcomes",
      "Choose free, paid, or subscription access",
    ],
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
  },
  {
    id: 4,
    title: "Start Learning",
    description:
      "Begin your learning journey with structured content and practical tasks.",
    points: ["Video lessons", "PDF resources", "Quizzes and assignments"],
    image:
      "https://images.unsplash.com/photo-1513258496099-48168024aec0",
  },
  {
    id: 5,
    title: "Track Progress",
    description:
      "Stay on track with progress indicators and resume support.",
    points: [
      "Completed lessons overview",
      "Course progress percentage",
      "Resume where you left",
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  },
  {
    id: 6,
    title: "Get Certificate",
    description:
      "Finish the course, download your certificate, and share your achievement.",
    points: [
      "Auto-generated certificate",
      "Download in one click",
      "Share on LinkedIn",
    ],
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952",
  },
];

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(1);

  const getOptimizedImageUrl = (url) => {
    if (!url) return "";

    const separator = url.includes("?") ? "&" : "?";
    return `${url}${separator}auto=format&fit=crop&w=900&q=70`;
  };

  const selectedStep =
    steps.find((step) => step.id === activeStep) || steps[0];
  const previewSteps = steps.slice(0, 3);

  return (
    <section className="bg-zinc-900 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-zinc-100 md:text-6xl">
            How EduSphere works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
            Start learning in simple, guided steps.
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_1fr]">
          <div className="rounded-xl border border-zinc-700 bg-zinc-300 p-6 md:p-8">
            <div className="flex h-80 items-center justify-center rounded-lg bg-zinc-300 md:h-105">
              <div className="w-full max-w-md">
                <div className="mx-auto h-14 w-14 overflow-hidden rounded-full border-2 border-zinc-500 bg-white">
                  <img
                    src={getOptimizedImageUrl(selectedStep.image)}
                    alt={selectedStep.title}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    width="80"
                    height="80"
                    className="h-full w-full object-cover"
                  />
                </div>

                <p className="mt-4 text-center text-base font-semibold text-zinc-800">
                  {selectedStep.title}
                </p>

                <div className="mt-4 rounded-2xl border border-zinc-300 bg-white px-4 py-4 shadow-sm">
                  <p className="text-xs font-medium text-zinc-500">Quick action</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-700">
                    {selectedStep.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-zinc-500" />
                    <span className="h-2 w-2 rounded-full bg-zinc-300" />
                    <span className="h-2 w-2 rounded-full bg-zinc-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-5xl font-medium leading-tight text-zinc-100 md:text-6xl">
              {selectedStep.title}
            </h3>

            <p className="mt-8 max-w-xl text-2xl leading-10 text-zinc-400">
              {selectedStep.description}
            </p>

            <div className="mt-10 border-t border-zinc-700">
              {previewSteps.map((step) => {
                const isActive = step.id === selectedStep.id;

                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(step.id)}
                    className="flex w-full items-center gap-4 border-b border-zinc-700 py-5 text-left transition"
                  >
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                        isActive
                          ? "bg-zinc-100 text-zinc-900"
                          : "bg-zinc-800 text-zinc-300"
                      }`}
                    >
                      {step.id}
                    </span>

                    <span
                      className={`text-lg ${
                        isActive
                          ? "font-semibold text-zinc-100"
                          : "font-medium text-zinc-500"
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
