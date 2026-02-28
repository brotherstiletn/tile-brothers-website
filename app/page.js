export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-black via-neutral-900 to-neutral-800 py-24 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('/gallery/project1.jpg')] bg-cover bg-center"></div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <img
            src="/logo.png"
            alt="Tile Brothers LLC Logo"
            className="mx-auto mb-8 w-40 h-40 object-contain drop-shadow-2xl"
          />

          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-wide">
            Luxury Bathroom Remodeling
          </h1>

          <p className="text-lg md:text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
            High-end tile, custom showers, marble & premium finishes in Nashville, Tennessee.
            Crafted with precision. Built to impress.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-2xl font-semibold text-lg shadow-2xl transition"
            >
              Get Free Luxury Estimate
            </a>

            <a
              href="https://wa.me/16154291271"
              target="_blank"
              className="border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black px-8 py-4 rounded-2xl font-semibold text-lg transition"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-12 bg-neutral-900 text-center">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-neutral-300">
          <div>
            <h3 className="text-yellow-500 text-xl font-semibold mb-2">Premium Materials</h3>
            <p>Marble, porcelain, custom tile & luxury finishes.</p>
          </div>
          <div>
            <h3 className="text-yellow-500 text-xl font-semibold mb-2">Detail-Oriented Craftsmanship</h3>
            <p>Clean lines, perfect leveling & waterproof systems.</p>
          </div>
          <div>
            <h3 className="text-yellow-500 text-xl font-semibold mb-2">5-Star Client Experience</h3>
            <p>Professional communication & on-time delivery.</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-yellow-500">Our Luxury Services</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { title: "Custom Walk-In Showers", img: "/services/tile.jpg" },
            { title: "Marble & Porcelain Installation", img: "/services/marble.jpg" },
            { title: "High-End Backsplashes", img: "/services/hardwood.jpg" }
          ].map((service, index) => (
            <div
              key={index}
              className="bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl hover:scale-105 transition-transform"
            >
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-yellow-500">
                  {service.title}
                </h3>
                <p className="text-neutral-400">
                  Elegant designs, precision installation, and lasting durability for upscale homes.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-neutral-950 py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-yellow-500">Recent Luxury Projects</h2>
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {["project1.jpg", "project2.jpg", "project3.jpg", "project4.jpg", "project5.jpg", "project6.jpg"].map((photo, index) => (
            <img
              key={index}
              src={`/gallery/${photo}`}
              alt={`Project ${index + 1}`}
              className="rounded-2xl shadow-2xl hover:scale-105 transition-transform"
            />
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-black py-20 px-6 text-center border-t border-neutral-800">
        <h2 className="text-3xl font-bold mb-6 text-yellow-500">Request Your Free Estimate</h2>
        <p className="mb-6 text-neutral-300 max-w-2xl mx-auto">
          Ready to transform your bathroom into a luxury space? Contact us today and let’s bring your vision to life.
        </p>

        <p className="mb-2 text-lg"><strong>Phone:</strong> (615) 429-1271</p>
        <p className="mb-2 text-lg"><strong>Location:</strong> Nashville, TN</p>

        <div className="flex justify-center gap-6 my-8 text-neutral-400">
          <a href="https://www.facebook.com/tilebrothersnashville" target="_blank" className="hover:text-yellow-500 transition">Facebook</a>
          <a href="https://www.instagram.com/tile22464" target="_blank" className="hover:text-yellow-500 transition">Instagram</a>
          <a href="https://www.tiktok.com/@tilebrothers2" target="_blank" className="hover:text-yellow-500 transition">TikTok</a>
        </div>

        <a
          href="https://wa.me/16154291271"
          target="_blank"
          className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black px-10 py-4 rounded-2xl shadow-2xl font-semibold text-lg transition"
        >
          Message Us on WhatsApp
        </a>
      </section>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/16154291271"
        target="_blank"
        className="fixed bottom-6 right-6 bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-full shadow-2xl font-semibold transition"
      >
        WhatsApp
      </a>

      {/* FOOTER */}
      <footer className="bg-black text-neutral-500 py-6 text-center border-t border-neutral-800">
        <p>© {new Date().getFullYear()} TILE BROTHERS LLC. Luxury Bathroom Remodeling.</p>
      </footer>
    </main>
  );
}


