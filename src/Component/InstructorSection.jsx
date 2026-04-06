import { instructorData } from "../data/InstructorData";

export default function InstructorSection() {
  return (
    <section className="py-18 px-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-[#7B7D7D] font-bold text-sm mb-2">
          Daily Yoga Guide
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#1a202c] mb-6">
          Meet Expert Instructors
        </h2>
        <p className="text-[#7B7D7D] max-w-2xl mx-auto text-sm leading-relaxed">
          Discover our team of professional practitioners dedicated to guiding
          you on your journey toward physical and mental well-being.
        </p>
      </div>

      {/* Instructor Cards Grid */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {instructorData.map((instructor) => (
          <div
            key={instructor.id}
            className="text-center group flex flex-col items-center"
          >
            {/* Image Container */}
            <div className="w-full mb-6 overflow-hidden">
              <img
                src={instructor.image}
                alt={instructor.name}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="px-2">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {instructor.name}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-70 mx-auto">
                {instructor.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
