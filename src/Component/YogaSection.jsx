import { Leaf, ShieldCheck, Users } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck className="w-4 h-4 text-gray-700" />,
    title: "Expert Instructors",
    description:
      "Yoga is more than just a practice — it’s a way of life. Whether you're a beginner or an experienced yogi, our welcoming community is here to support you every step of the way.",
  },
  {
    icon: <Leaf className="w-4 h-4 text-gray-700" />,
    title: "Transformative Power",
    description:
      "Yoga transforms not only the body but also the mind and soul. No matter your level, our inclusive environment helps you grow and heal through the power of yoga.",
  },
  {
    icon: <Users className="w-4 h-4 text-gray-700" />,
    title: "Welcoming Community",
    description:
      "Feel at home with a community that embraces everyone. From your first pose to your hundredth, we're here to support and encourage you on your yoga journey.",
  },
];

export default function YogaSection() {
  return (
    <div className="space-y-6">
      {features.map((feature, index) => (
        <div>
          <div key={index} className="flex items-start gap-2">
            <div className="p-1 bg-gray-100 rounded-lg">{feature.icon}</div>

            <h3 className="text-md font-bold text-gray-800">{feature.title}</h3>
          </div>
          <p className="text-sm text-gray-500 mt-2 leading-relaxed">
            {feature.description}
          </p>
        </div>
      ))}
    </div>
  );
}
