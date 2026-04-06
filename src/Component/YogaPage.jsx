import YogaImg from "./YogaImg";
import YogaSection from "./YogaSection";

export default function YogaPage() {
  return (
    <section className="py-12 md:py-22">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Top Content (CENTERED) */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-gray-500 text-sm mb-2">Daily Yoga Guide</p>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            Your Life For Greater Self Of Yoga
          </h1>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mus
            vulputate scelerisque mollis luctus risus nulla.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <YogaSection />
          <YogaImg />
        </div>
      </div>
    </section>
  );
}
