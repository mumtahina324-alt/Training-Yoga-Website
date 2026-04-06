export default function JourneyDetailModal({ isOpen, onClose, data }) {
  if (!isOpen || !data) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
      >
        {/* Image Section */}
        <div className="w-full md:w-2/5 h-auto md:h-auto">
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Section */}
        <div className="w-full md:w-3/5 p-5 md:p-7 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest bg-gray-100 px-5 py-1 rounded-full text-gray-700">
              Yoga Journey
            </span>

            <h2 className="text-lg md:text-xl font-bold text-gray-900 mt-3 mb-3 leading-snug">
              {data.title}
            </h2>

            <h4 className="text-sm font-bold text-gray-800 mb-2">Our Story</h4>

            <p className="text-sm text-gray-500 leading-relaxed line-clamp-5 mb-4">
              {data.history}
            </p>
          </div>

          {/* Button */}
          <button
            onClick={onClose}
            className="mt-8 w-fit px-4 py-2 bg-gray-900 text-white text-sm rounded-xl font-semibold hover:bg-black transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
