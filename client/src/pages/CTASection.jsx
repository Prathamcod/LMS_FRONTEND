const CTASection = () => {
  const learnerImage =
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=75";

  return (
    <section className="bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-8 rounded-3xl border border-gray-200 bg-black p-6 shadow-sm md:grid-cols-2 md:p-10 lg:p-12">
          <div className="order-2 md:order-1">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">
              Ready to Begin
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-white md:text-5xl">
              Start Learning Today
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-300">
              Join learners building in-demand skills with expert-led courses and
              flexible learning paths.
            </p>

            <div className="mt-8">
              <button className="rounded-xl bg-white px-7 py-3 text-base font-semibold text-gray-900 transition hover:bg-gray-200 active:scale-95">
                Browse Courses
              </button>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <img
              src={learnerImage}
              alt="Student learning online"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              width="900"
              height="640"
              className="h-64 w-full rounded-2xl object-cover object-center md:h-80 lg:h-84"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
