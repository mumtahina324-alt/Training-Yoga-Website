import heroImg from "../assets/HeroSection.png";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[60vh] sm:h-screen min-h-120 flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 
                   bg-no-repeat bg-cover bg-center
                   sm:bg-position-[60%_center] md:bg-position-[70%_center]"
        style={{
          backgroundImage: `url(${heroImg})`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl sm:max-w-xl">
            <p className="text-sm font-semibold sm:text-sm text-[#ECF0F1] mt-15 lg:mt-12 uppercase tracking-widest">
              Daily Yoga Guide
            </p>

            <h1 className="text-[#ECF0F1] text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5">
              I’M SOPHIE MOORE. A CERTIFIED YOGA INSTRUCTOR
            </h1>

            <p className="text-sm sm:text-sm text-gray-400 mb-6 max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mus
              vulputate scelerisque mollis luctus risus nulla. Pharetra laoreet
              felis euismod et. Id bibendum
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button className="bg-[#D7DBDD] text-[#17202A] px-8 py-2 rounded-xl text-sm font-bold hover:bg-gray-200 transition">
                GET A FREE CLASS
              </button>

              <button className="border border-[#D7DBDD] text-[#D7DBDD] px-8 py-2 rounded-xl text-sm font-semibold hover:bg-white/10 transition">
                CONTACT ME
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {/* Popular Tags Label */}
              <span className="sm:text-sm text-[#ECF0F1] lg:text-[#17202A] font-bold text-sm md:text-md">
                Popular Tags
              </span>

              {/* Tags Wrapper */}
              <div className="flex flex-wrap gap-2">
                {["New Fitness", "Health Goal", "Fit Goal"].map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/30 px-6 py-2 rounded-full text-sm text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
