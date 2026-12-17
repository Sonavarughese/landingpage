
export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F8F7F2] px-8 md:px-20 py-24"
    >
      {/* Background Decoration */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-purple-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-0 w-72 h-72 bg-green-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div className="relative group">

          <div className="bg-gradient-to-br from-[#DCD5F5] to-[#B8CDBD] rounded-[40px] p-6 shadow-xl transform transition duration-500 group-hover:-translate-y-3 group-hover:rotate-1">

            <div className="bg-[#F5EFE4] rounded-[30px] min-h-[420px] flex flex-col items-center justify-center text-center p-10">

              <span className="text-8xl mb-6">🌿</span>

              <h3 className="text-3xl font-bold text-[#526B5D]">
                Your Mind Deserves Peace
              </h3>

              <p className="text-gray-600 mt-4 max-w-sm">
                Take a moment. Breathe deeply. Give yourself the care you deserve.
              </p>

            </div>
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-8 -right-4 md:-right-8 bg-white rounded-2xl shadow-xl p-6 hover:scale-105 transition duration-300">
            <p className="text-3xl">💜</p>
            <h4 className="font-bold text-[#526B5D] mt-2">
              Self Love First
            </h4>
            <p className="text-sm text-gray-500">
              Make yourself a priority
            </p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div>

          <p className="text-purple-600 font-semibold tracking-[0.2em] uppercase text-sm">
            About Mindora
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#283C35] mt-5 leading-tight">
            A Little More Peace,
            <span className="text-purple-500"> A Lot More You.</span>
          </h2>

          <p className="text-gray-600 text-lg mt-7 leading-relaxed">
            Mindora is a space created to inspire a healthier relationship
            with yourself. We believe wellness is not just about physical
            fitness, but also about nurturing your mind and emotions.
          </p>

          <p className="text-gray-600 mt-5 leading-relaxed">
            Through yoga, meditation, mindfulness, and self-care practices,
            we encourage you to slow down, reconnect with yourself, and
            create a lifestyle that supports your overall well-being.
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-6 mt-10">

            <div className="flex items-start gap-3">
              <span className="text-2xl">🌱</span>
              <div>
                <h4 className="font-bold text-[#283C35]">
                  Mindful Living
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  Live with awareness and balance.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl">🧘</span>
              <div>
                <h4 className="font-bold text-[#283C35]">
                  Inner Balance
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  Connect your mind and body.
                </p>
              </div>
            </div>

          </div>

          {/* Button */}
          <a
            href="#services"
            className="inline-block mt-10 bg-[#526B5D] text-white px-9 py-4 rounded-full font-semibold shadow-lg hover:bg-purple-600 hover:-translate-y-1 transition duration-300"
          >
            Discover More →
          </a>

        </div>

      </div>
    </section>
  );
}
