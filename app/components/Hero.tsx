export default function Hero() {
  return (
    <section id="hero" className="flex flex-col items-center justify-center text-center min-h-screen bg-white dark:bg-gray-900 py-20">
      <h2 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        Hi, I’m Kidist Addisie
      </h2>
      <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-6">
        Software Engineer | Backend & FinTech Specialist
      </p>
      <a
        href="#projects"
        className="bg-gray-800 text-white px-6 py-3 rounded-md hover:bg-gray-700 transition"
      >
        View Projects
      </a>
    </section>
  );
}
