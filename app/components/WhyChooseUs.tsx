import { Shield, Award, Clock, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Trusted & Reliable",
    description:
      "Fully insured and background‑checked caregivers you can trust in your home.",
  },
  {
    icon: Award,
    title: "Qualified Staff",
    description:
      "Our team consists of trained and experienced care professionals.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "Round‑the‑clock care services available whenever you need support.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Care",
    description:
      "Customized care plans designed to meet individual needs and preferences.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-green-600 font-semibold mb-2">Why Choose Us</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Sets Us Apart
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We're committed to excellence in care delivery and building lasting
            relationships with our clients and their families.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">

          {/* LEFT — FEATURES LIST */}
          <div className="space-y-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex gap-4">
                  <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="size-6 text-green-600" />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT — IMAGE */}
          <div className="rounded-2xl overflow-hidden shadow-xl hidden md:block">
            <img
              src="/trustedCarer.jpg"
              alt="Caregiver supporting patient"
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
