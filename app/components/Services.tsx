import { Heart, Home, Pill, Users } from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Personal Care Support",
    description:
      "Assistance with bathing, dressing, grooming, mobility, and daily routines — always delivered with dignity and respect.",
  },
  {
    icon: Home,
    title: "Household & Domestic Help",
    description:
      "Support with cleaning, meal preparation, laundry, and maintaining a safe, comfortable home environment.",
  },
  {
    icon: Pill,
    title: "Medication Administration",
    description:
      "Consistent, careful medication administration that protects wellbeing and maintains routinewith trusted, reliable support."
  },
  {
    icon: Users,
    title: "Companionship & Social Support",
    description:
      "Friendly conversation, emotional support, and meaningful activities to reduce loneliness and improve wellbeing.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-green-600 font-semibold mb-2">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Compassionate Support Tailored to Your Needs
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We provide personalised care services designed to support independence, comfort, and quality of life for every individual we assist.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="bg-green-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="size-7 text-green-600" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
