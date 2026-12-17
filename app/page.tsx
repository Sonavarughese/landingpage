import Navigation from "./src/components/navigation";
import Footer from "./src/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F7F2] text-[#283C35]">

      {/* NAVBAR */}
      <Navigation />

      {/* HERO SECTION */}
      <section
        id="home"
        className="min-h-[90vh] flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-20 gap-12"
      >
        <div className="max-w-xl">
          <p className="text-purple-600 font-semibold tracking-widest uppercase mb-5">
            Find Your Inner Peace
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Your Journey to
            <span className="text-purple-500"> Inner Wellness</span>
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-relaxed">
            Discover balance, peace, and happiness through mindful living,
            meditation, and yoga. Take the first step towards a healthier you.
          </p>

          <div className="flex gap-4 mt-8 flex-wrap">
            <a
              href="#services"
              className="bg-[#526B5D] text-white px-8 py-4 rounded-full hover:bg-purple-600 transition duration-300"
            >
              Explore Services
            </a>

            <a
              href="#about"
              className="border border-[#526B5D] px-8 py-4 rounded-full hover:bg-[#526B5D] hover:text-white transition duration-300"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <div className="rounded-[40px] bg-gradient-to-br from-[#DCD5F5] to-[#B8CDBD] p-6 shadow-xl hover:-translate-y-3 transition duration-500">
            <div className="min-h-[400px] rounded-[30px] bg-[#F5EFE4] flex flex-col items-center justify-center text-center p-8">
              <span className="text-8xl mb-6">🧘‍♀️</span>
              <h2 className="text-3xl font-semibold text-[#526B5D]">
                Breathe. Relax. Restore.
              </h2>
              <p className="text-gray-600 mt-3">
                Make your mental wellness a priority.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="px-8 md:px-20 py-24 bg-white"
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-purple-600 font-semibold uppercase tracking-widest">
            About Mindora
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            A Space for Your Mind and Soul
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mt-8">
            Mindora is a wellness platform dedicated to helping people
            achieve a healthier balance between mind and body. We believe
            that true wellness begins with taking care of yourself.
            Through yoga, meditation, and mindful practices, we help you
            create a peaceful lifestyle.
          </p>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="px-8 md:px-20 py-24"
      >
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold uppercase tracking-widest">
            What We Offer
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Explore Our Services
          </h2>

          <p className="text-gray-600 mt-5">
            Simple practices for a healthier and happier life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {[
            {
              icon: "🧘",
              title: "Mental Wellness",
              description:
                "Improve your emotional well-being and develop a healthier mindset.",
            },
            {
              icon: "🌿",
              title: "Meditation",
              description:
                "Find calmness and improve your focus through mindful meditation.",
            },
            {
              icon: "💜",
              title: "Stress Management",
              description:
                "Learn practical ways to manage stress and maintain inner peace.",
            },
          ].map((service, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-4 transition duration-500 border border-gray-100"
            >
              <span className="text-5xl">{service.icon}</span>

              <h3 className="text-2xl font-bold mt-6">
                {service.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-relaxed">
                {service.description}
              </p>

              <a
                href="#contact"
                className="inline-block mt-6 text-purple-600 font-semibold hover:text-purple-800"
              >
                Learn More →
              </a>
            </div>
          ))}

        </div>
      </section>

      {/* YOGA SECTION */}
      <section
        id="yoga"
        className="bg-[#E8EDE5] px-8 md:px-20 py-24"
      >
        <div className="flex flex-col md:flex-row items-center gap-16">

          <div className="flex-1 text-center">
            <div className="bg-[#D5DCCF] rounded-[40px] p-16 shadow-inner">
              <span className="text-9xl">🧘‍♀️</span>
            </div>
          </div>

          <div className="flex-1">
            <p className="text-purple-600 font-semibold uppercase tracking-widest">
              Mindful Movement
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
              Find Balance Through Yoga
            </h2>

            <p className="text-gray-600 text-lg mt-6 leading-relaxed">
              Yoga is more than physical exercise. It is a way to connect
              your mind, body, and breathing. Build flexibility, improve
              concentration, and create a peaceful daily routine.
            </p>

            <a
              href="#contact"
              className="inline-block mt-8 bg-[#526B5D] text-white px-8 py-4 rounded-full hover:bg-purple-600 transition duration-300"
            >
              Start Your Journey
            </a>
          </div>

        </div>
      </section>

      {/* WELLNESS SECTION */}
      <section className="px-8 md:px-20 py-24 bg-white">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-purple-600 font-semibold uppercase tracking-widest">
            Your Daily Reminder
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Small Steps. Meaningful Changes.
          </h2>

          <p className="text-gray-600 text-lg mt-6 leading-relaxed">
            Wellness is not about perfection. It is about making small,
            consistent choices that support your physical and mental health.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">

          {[
            ["🌅", "Start Your Day Mindfully", "Give yourself a peaceful start every morning."],
            ["💧", "Take Care of Yourself", "Make time for rest, movement, and hydration."],
            ["🌙", "Rest and Recharge", "Allow your mind and body to recover."],
          ].map((item, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-3xl bg-[#F8F7F2] hover:bg-[#E8E2F5] hover:-translate-y-3 transition duration-500"
            >
              <span className="text-5xl">{item[0]}</span>

              <h3 className="text-xl font-bold mt-5">
                {item[1]}
              </h3>

              <p className="text-gray-600 mt-3">
                {item[2]}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section
        id="testimonials"
        className="px-8 md:px-20 py-24 bg-[#F0EDF8]"
      >
        <div className="text-center mb-14">
          <p className="text-purple-600 font-semibold uppercase tracking-widest">
            Testimonials
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            What People Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {[
            {
              quote:
                "Mindora helped me make time for myself and develop a more mindful routine.",
              name: "Sarah",
            },
            {
              quote:
                "The wellness practices helped me feel calmer and more focused in my daily life.",
              name: "Ananya",
            },
            {
              quote:
                "I love the idea of making wellness a part of everyday life.",
              name: "Emily",
            },
          ].map((review, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition duration-300"
            >
              <div className="text-purple-500 text-3xl">“</div>

              <p className="text-gray-600 leading-relaxed mt-3">
                {review.quote}
              </p>

              <h3 className="font-bold mt-6">
                {review.name}
              </h3>
            </div>
          ))}

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="px-8 md:px-20 py-24 bg-[#526B5D] text-white text-center"
      >
        <p className="text-purple-200 font-semibold uppercase tracking-widest">
          Begin Today
        </p>

        <h2 className="text-4xl md:text-6xl font-bold mt-5">
          Make Your Wellness a Priority
        </h2>

        <p className="text-gray-200 text-lg max-w-2xl mx-auto mt-6">
          Your journey towards a healthier mind and body starts with one
          small step. Take that step with Mindora.
        </p>

        <a
          href="mailto:hello@mindora.com"
          className="inline-block mt-10 bg-white text-[#526B5D] px-10 py-4 rounded-full font-semibold hover:bg-purple-200 transition duration-300"
        >
          Contact Us
        </a>
      </section>

      {/* FOOTER */}
      <Footer />

    </main>
  );
}