export default function Blog() {
  const posts = [
    {
      title: "Digital Marketing Trends 2026",
      desc: "AI-powered campaigns & hyper-personalization.",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "SEO That Actually Works",
      desc: "Practical SEO strategies for fast ranking.",
      color: "from-sky-400 to-blue-500",
    },
    {
      title: "Social Media Growth Secrets",
      desc: "Turn followers into paying customers.",
      color: "from-green-400 to-emerald-500",
    },
  ];

  return (
    <div className="p-10">
      <h1 className="text-4xl font-extrabold mb-10 text-center text-purple-600">
        Marketing Insights ✨
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {posts.map((post, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${post.color} text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition`}
          >
            <h2 className="font-bold text-2xl mb-3">{post.title}</h2>
            <p className="opacity-90">{post.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
