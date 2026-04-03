const MainSection = () => {
  return (
    <section className="bg-linear-to-r from-gray-300 via-white to-purple-50 py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-6">
          <h1 className="text-5xl font-bold leading-tight text-gray-900">
            Learn New Skills and Build Your Future
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
            Access high-quality courses from expert instructors and learn at
            your own pace with our modern LMS platform.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="px-6 py-3 rounded-xl text-white font-semibold bg-black hover:bg-gray-800 transition cursor-pointer shadow-lg">
              Browse Courses
            </button>

            <button className="px-6 py-3 rounded-xl border border-black text-black hover:bg-gray-200 cursor-pointer transition">
              Become Instructor
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="https://thermiteeducare.com/wp-content/uploads/2023/07/Thermite-Medical-Coding-3-1024x1024.png"
            alt="Main Section"
            className="w-full max-w-xl object-cover drop-shadow-2xl rounded-3xl transform hover:scale-105 transition duration-500 "
          />
        </div>
      </div>
    </section>
  );
};

export default MainSection;
