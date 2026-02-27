export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-white py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT — IMAGE (DESKTOP ONLY) */}
        <div className="hidden md:block">
          <img
            src="/CareGiverSupportingElder.jpg"
            alt="Caregiver supporting elderly person"
            className="w-full h-auto rounded-2xl shadow-lg object-cover"
          />
        </div>

        {/* RIGHT — TEXT */}
        <div className="text-center md:text-left space-y-6">

          {/* Centered heading */}
          <p className="text-green-600 font-semibold tracking-wide text-center md:text-left">
            About Us
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Dedicated to Providing Quality Care
          </h2>

          <p className="text-gray-600 text-lg">
            We provide compassionate, professional care for adults 18+ across
            Cambridgeshire. Whether supporting individuals with age‑related
            conditions or those with special needs, our focus is always on
            dignity, respect, and personalised attention.
          </p>

          <p className="text-gray-600 text-lg">
            With a commitment to reliability, quick response times, and genuine
            care, we support families by ensuring their loved ones receive the
            highest standard of support.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div>
              <div className="text-3xl text-green-600 font-bold mb-1">
                2+
              </div>
              <div className="text-gray-600">Years Operating</div>
            </div>

            <div>
              <div className="text-3xl text-green-600 font-bold mb-1">
                24hr
              </div>
              <div className="text-gray-600">Response Time</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
