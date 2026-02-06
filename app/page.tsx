export default function Home() {
  return (
    <div className="p-10">
      {/* Hero Section */}
      <section className="text-center mb-20 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-3xl p-16 shadow-xl">
        <h1 className="text-5xl font-extrabold mb-6">
          Scale Your Brand Online 📈
        </h1>
        <p className="text-lg mb-8 opacity-90">
          Performance-driven digital marketing for modern businesses.
        </p>
        <button className="bg-white text-purple-600 font-bold px-8 py-4 rounded-full shadow-lg hover:scale-105 transition">
          Get Free Strategy Call
        </button>
      </section>

      {/* Services */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-2xl shadow hover:shadow-xl transition">
          <h3 className="font-bold text-2xl mb-3 text-purple-600">
            🔍 SEO Growth
          </h3>
          <p className="text-gray-700">
            Dominate Google rankings with smart optimization.
          </p>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-2xl shadow hover:shadow-xl transition">
          <h3 className="font-bold text-2xl mb-3 text-pink-500">
            📱 Social Media
          </h3>
          <p className="text-gray-700">
            Build loyal audiences & viral campaigns.
          </p>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-2xl shadow hover:shadow-xl transition">
          <h3 className="font-bold text-2xl mb-3 text-sky-500">
            💰 Paid Ads
          </h3>
          <p className="text-gray-700">
            Maximize ROI with high-converting ads.
          </p>
        </div>
      </section>
    </div>
  );
}
