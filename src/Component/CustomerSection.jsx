import { Quote, Star } from "lucide-react";
import { customerData } from "../data/CustomerData";

export default function CustomerSection() {
  return (
    <section className="py-20 px-4 bg-white max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-[#7B7D7D] font-medium text-sm mb-2">
          Daily Yoga Guide
        </p>
        <h2 className="text-4xl md:text-4xl font-bold text-gray-900 mb-6">
          What They Say About Our <br className="hidden md:block" /> Customer?
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mus vulputate
          scelerisque mollis luctus risus nulla. Pharetra laoreet felis euismod
          et. Id bibendum.
        </p>
      </div>

      {/* Testimonial Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {customerData.map((item) => (
          <div
            key={item.id}
            // Mobile ke liye p-4 (small padding) aur desktop ke liye p-6 rakha hai
            className="bg-[#f0f3f4] p-4 md:p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative"
          >
            {/* Top Bar: Stars & Tag */}
            <div className="flex justify-between items-center mb-4 md:mb-6">
              <div className="flex gap-1">
                {[...Array(item.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={14} // Stars ko halka chhota kiya hai
                    className="fill-gray-500 text-gray-500"
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-600">
                <span className="p-1 bg-gray-400 rounded-full text-white">
                  <Quote size={8} fill="currentColor" />
                </span>
                Testimonial
              </div>
            </div>

            {/* Review Text */}
            {/* mb-5 on mobile to keep it compact */}
            <p className="text-gray-800 text-[12px] leading-relaxed mb-5 md:mb-8 font-medium">
              "{item.review}"
            </p>

            {/* User Info */}
            <div className="flex items-center gap-3 md:gap-4">
              <img
                src={item.image}
                alt={item.name}
                // Image size mobile par 10 (40px) aur desktop par 12 (48px)
                className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border-2 border-white"
              />
              <div>
                <h4 className="text-[13px] md:text-sm font-bold text-gray-900 leading-tight">
                  {item.name}
                </h4>
                <p className="text-[9px] md:text-[10px] text-gray-500 uppercase">
                  {item.position}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
