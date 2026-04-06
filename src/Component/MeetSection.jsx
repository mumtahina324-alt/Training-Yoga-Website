import BigSection from "../assets/big large section.png";

export default function MeetSection() {
  return (
    <section className="relative w-full min-h-175 md:h-200 flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${BigSection})`,
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40 md:bg-black/30"></div>
      </div>

      {/* Content Container */}
      <div className="relative w-full max-w-6xl mx-auto px-6 pt-20 pb-10 md:pb-16 flex flex-col justify-center text-[#ECF0F1]">
        {/* Top Small Text */}
        <p className="text-xs md:text-sm font-semibold mb-3 text-[#ECF0F1]">
          More Power Efficiently
        </p>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-2xl leading-[1.1]">
          Where Sustainability <br className="hidden md:block" /> Meets
          Meditation.
        </h1>

        {/* Description Text - Iska margin-bottom badha diya hai card ko niche dhakilne ke liye */}
        <p className="text-sm md:text-base text-gray-200 max-w-xl leading-relaxed mb-16 md:mb-28">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mus vulputate
          scelerisque mollis luctus risus nulla. Pharetra laoreet felis euismod
          et. Id bibendum.
        </p>

        {/* Floating Card - Ab ye niche dikhega */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl w-full max-w-75 shadow-2xl">
          {/* Top Row: Avatars, Badge and Status */}
          <div className="flex items-center gap-4 mb-4">
            {/* Avatar Group */}
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 md:w-11 md:h-11 rounded-full border-2 border-white/50 overflow-hidden"
                >
                  <img
                    src={`https://i.pravatar.cc/150?u=${i + 20}`}
                    alt="user"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Plus 2k Badge */}
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-white/10">
              <p className="text-[10px] font-bold text-[#ECF0F1]">Plus 2k</p>
            </div>

            {/* Trusted Text */}
            <p className="text-[10px] font-bold text-[#ECF0F1]">Trusted</p>
          </div>

          {/* Card Bottom: Heading */}
          <div>
            <h3 className="text-white text-sm md:text-sm font-bold leading-tight">
              The Perfect Organizer And <br /> Developer For Dream Agency
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
