import { useState } from "react";
import { journeyData } from "../data/JourneyData";
import JourneyDetailModal from "./JourneyDetailModal"; // ইমপোর্ট করুন

export default function JourneySection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJourney, setSelectedJourney] = useState(null);

  const openModal = (item) => {
    setSelectedJourney(item);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedJourney(null);
    document.body.style.overflow = "unset";
  };

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="text-center mb-12">
        <p className="text-[#7B7D7D] font-medium text-sm mb-2 uppercase tracking-widest">
          Daily Yoga Guide
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Start Your Journey Today
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed mb-2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mus vulputate
          scelerisque mollis luctus risus nulla.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {journeyData.map((item) => (
          <div
            key={item.id}
            className="flex flex-col h-full shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden border border-gray-100 group"
          >
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt="Yoga Session"
                className="w-full aspect-video object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="px-8 pb-8 pt-6 grow flex flex-col">
              <h3 className="text-lg font-bold text-[#17202A] mb-3 leading-tight">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 grow line-clamp-3">
                {item.description}
              </p>

              <button
                onClick={() => openModal(item)}
                className="text-[#17202A] font-bold text-sm inline-flex items-center gap-2 group/btn w-fit"
              >
                Learn More
                <span className="group-hover/btn:translate-x-2 transition-transform duration-300">
                  →
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Component */}
      <JourneyDetailModal
        isOpen={isModalOpen}
        onClose={closeModal}
        data={selectedJourney}
      />
    </section>
  );
}
