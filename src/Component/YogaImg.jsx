import ImgYoga1 from "../assets/yoga/y-1.png";
import ImgYoga2 from "../assets/yoga/y-2.png";
import ImgYoga3 from "../assets/yoga/y-3.png";

export default function YogaImg() {
  return (
    <div className="flex flex-col gap-2 max-w-sm ml-auto">
      {/* Top Image */}
      <div className="w-full h-full flex items-center justify-center overflow-hidden">
        <img
          src={ImgYoga1}
          alt="Yoga group"
          className="max-h-full max-w-full object-contain"
        />
      </div>

      {/* Bottom Images */}
      <div className="grid grid-cols-2 gap-2">
        <div className="h-auto flex items-center justify-center overflow-hidden">
          <img
            src={ImgYoga2}
            alt="Yoga class"
            className="max-h-full max-w-full object-contain"
          />
        </div>

        <div className="h-auto flex items-center justify-center overflow-hidden">
          <img
            src={ImgYoga3}
            alt="Yoga instructor"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
