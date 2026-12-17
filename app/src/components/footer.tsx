export default function Footer() {
  return (

    <footer className="relative overflow-hidden bg-[#183C2A] text-white px-6 pt-16 pb-8">

      {/* BACKGROUND DECORATION */}

      <div className="absolute -top-20 -right-20 w-72 h-72 bg-green-500/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto">

        {/* FOOTER CONTENT */}

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-12">

          {/* BRAND */}

          <div>

            <h2 className="text-3xl font-bold">
              mindora<span className="text-purple-400">.</span>
            </h2>

            <p className="text-green-100 mt-5 leading-7">
              Find balance. Embrace mindfulness.
              Make your wellbeing a priority.
            </p>

            <p className="text-green-200 mt-5 text-sm">
              🌿 Your journey to inner peace starts here.
            </p>

          </div>


          {/* EXPLORE */}

          <div>

            <h3 className="font-bold text-xl">
              Explore
            </h3>

            <div className="flex flex-col gap-4 mt-6 text-green-100">

              <a href="#home" className="hover:text-purple-300 hover:translate-x-2 transition-all duration-300">
                Home
              </a>

              <a href="#about" className="hover:text-purple-300 hover:translate-x-2 transition-all duration-300">
                About Us
              </a>

              <a href="#services" className="hover:text-purple-300 hover:translate-x-2 transition-all duration-300">
                Services
              </a>

              <a href="#yoga" className="hover:text-purple-300 hover:translate-x-2 transition-all duration-300">
                Yoga
              </a>

              <a href="#contact" className="hover:text-purple-300 hover:translate-x-2 transition-all duration-300">
                Contact
              </a>

            </div>

          </div>


          {/* SERVICES */}

          <div>

            <h3 className="font-bold text-xl">
              Our Services
            </h3>

            <div className="flex flex-col gap-4 mt-6 text-green-100">

              <a href="#services" className="hover:text-purple-300 transition">
                Mental Wellness
              </a>

              <a href="#services" className="hover:text-purple-300 transition">
                Meditation
              </a>

              <a href="#services" className="hover:text-purple-300 transition">
                Stress Management
              </a>

              <a href="#services" className="hover:text-purple-300 transition">
                Self Care
              </a>

              <a href="#yoga" className="hover:text-purple-300 transition">
                Yoga Sessions
              </a>

            </div>

          </div>


          {/* CONTACT */}

          <div>

            <h3 className="font-bold text-xl">
              Connect With Us
            </h3>

            <p className="text-green-100 mt-6">
              Have questions? Connect with us.
            </p>

            <a
              href="mailto:hello@mindora.com"
              className="inline-block text-green-200 mt-4 hover:text-white transition"
            >
              hello@mindora.com
            </a>

            {/* SOCIAL MEDIA */}

            <div className="flex gap-5 mt-7 text-2xl">

              <a href="#" aria-label="Instagram" className="hover:scale-125 transition duration-300">
                📷
              </a>

              <a href="#" aria-label="Facebook" className="hover:scale-125 transition duration-300">
                📘
              </a>

              <a href="#" aria-label="YouTube" className="hover:scale-125 transition duration-300">
                ▶️
              </a>

            </div>

          </div>

        </div>


        {/* NEWSLETTER */}

        <div className="border-t border-green-700 mt-14 pt-10 text-center">

          <h3 className="text-2xl font-bold">
            Stay Connected 🌿
          </h3>

          <p className="text-green-200 mt-3">
            Make wellness a part of your everyday life.
          </p>

        </div>


        {/* COPYRIGHT */}

        <div className="border-t border-green-700 mt-10 pt-7 flex flex-col md:flex-row justify-between items-center gap-4 text-green-200 text-sm">

          <p>
            © 2026 Mindora. All Rights Reserved.
          </p>

          <p>
            Made with 💚 for your wellbeing.
          </p>

        </div>

      </div>

    </footer>
  );
}