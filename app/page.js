export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      {/* HERO */}
      <section className="bg-gray-100 py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          TILE BROTHERS LLC
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Professional Tile, Hardwood & Marble Installation in Nashville, Tennessee
        </p>
        <p className="mb-8 text-gray-600 max-w-2xl mx-auto">
          Quality craftsmanship. Honest pricing. Installation built to last.
        </p>
        <a
          href="#contact"
          className="inline-block bg-black text-white px-8 py-4 rounded-2xl shadow-md text-lg"
        >
          Request a Free Estimate
        </a>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="rounded-2xl shadow-lg p-6 text-center border">
            <h3 className="text-xl font-semibold mb-2">Tile Installation</h3>
            <p className="text-gray-600">
              Bathrooms, showers, backsplashes, kitchens and full flooring installation with precision and durability.
            </p>
          </div>

          <div className="rounded-2xl shadow-lg p-6 text-center border">
            <h3 className="text-xl font-semibold mb-2">Hardwood Floors</h3>
            <p className="text-gray-600">
              Professional hardwood floor installation that enhances beauty and value of your home.
            </p>
          </div>

          <div className="rounded-2xl shadow-lg p-6 text-center border">
            <h3 className="text-xl font-semibold mb-2">Marble & Custom Work</h3>
            <p className="text-gray-600">
              High-end marble installations and custom projects with detailed craftsmanship.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-gray-50 py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Why Choose TILE BROTHERS LLC?</h2>
          <p className="text-gray-600 text-lg">
            We are a locally operated company serving Nashville and surrounding areas. Our mission is to provide long-lasting installations with attention to detail, clear communication, and reliable timelines.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Contact Us</h2>
        <p className="mb-2"><strong>Phone:</strong> (615) 000-0000</p>
        <p className="mb-2"><strong>Email:</strong> info@tilebrothersllc.com</p>
        <p><strong>Location:</strong> Nashville, Tennessee</p>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-6 text-center">
        <p>© {new Date().getFullYear()} TILE BROTHERS LLC. All rights reserved.</p>
      </footer>
    </main>
  );
}
