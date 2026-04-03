import { useRef } from "react";
import courses from "../utils/courses";

const Trending = () => {
  const scrollRef = useRef(null);

  const getOptimizedImageUrl = (url) => {
    if (!url) return "";

    if (url.includes("images.unsplash.com")) {
      const separator = url.includes("?") ? "&" : "?";
      return `${url}${separator}auto=format&fit=crop&w=720&q=65`;
    }

    return url;
  };

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -344, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 344, behavior: "smooth" });
  };

  const handleWheelScroll = (event) => {
    if (!scrollRef.current) return;

    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      scrollRef.current.scrollBy({
        left: event.deltaY,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            Trending on EduSphere
          </h2>

          <div className="flex items-center gap-2">
            <button
              onClick={scrollLeft}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-sm transition hover:bg-gray-100 hover:border-gray-400 active:scale-95"
              aria-label="Scroll left"
            >
              ←
            </button>

            <button
              onClick={scrollRight}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-sm transition hover:bg-gray-100 hover:border-gray-400 active:scale-95"
              aria-label="Scroll right"
            >
              →
            </button>
          </div>
        </div>

        {/* Scroll Container */}
        <div
          ref={scrollRef}
          onWheel={handleWheelScroll}
          className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide snap-x snap-mandatory pb-2"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {courses.map((course) => (
            <div
              key={course.id}
              className="group min-w-[320px] snap-start bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-lg transition duration-300"
            >
              <img
                src={getOptimizedImageUrl(course.image)}
                alt={course.title}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                width="320"
                height="176"
                className="w-full h-44 object-cover"
              />

              <div className="p-5">
                <div className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                  Trending Course
                </div>

                <h3 className="mt-3 text-xl leading-7 font-semibold text-gray-900">
                  {course.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-gray-600">
                  {course.instructor}
                </p>

                <div className="mt-5 flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2">
                  <span className="text-sm font-semibold text-amber-500">
                    ⭐ {course.rating}
                  </span>
                  <span className="text-base font-bold text-gray-900">
                    {course.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trending;
