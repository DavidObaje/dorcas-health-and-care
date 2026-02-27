export default function Hero() {
  return (
    <section className="w-full bg-white pt-24 pb-20 md:pt-20 md:pb-16">
  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

    <div className="text-center md:text-left space-y-6 max-w-2xl">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
        Caring for your loved ones with{" "}
        <span className="text-green-600">Compassion</span>
      </h1>

      <p className="text-gray-600 text-lg md:text-xl">
        Professional, personalized care services delivered with dignity, respect, 
        and genuine compassion. We're here to support you and your family every 
        step of the way.
      </p>

      <div className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center md:justify-start">
  <a
    href="#contact"
    className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition text-center"
  >
    Get in Touch
  </a>

  <a
    href="#services"
    className="border border-green-600 text-green-600 px-6 py-3 rounded-lg font-medium hover:bg-green-50 transition text-center"
  >
    Our Services
  </a>
</div>

    </div>


    {/* RIGHT SIDE — IMAGE (DESKTOP ONLY) */}
    <div className="hidden md:block">
      <img
        src="/elderlyWomanwiithCareGiver.jpg"
        alt="Elderly woman with caregiver"
        className="w-full h-auto rounded-2xl shadow-lg object-cover"
      />
    </div>

  </div>
</section>
  )
}
