export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center bg-gray-50 dark:bg-gray-800">
      <h2 className="text-4xl md:text-6xl font-bold mb-4">Hi, I’m Kidist Addisie</h2>
      <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-6">
        Software Engineer | Backend & FinTech Specialist
      </p>
      <div>
         <a href="#projects" className="bg-gray-800 text-white px-6 py-3 rounded-md hover:bg-gray-700 transition">
         View Projects
         </a>
      </div>
    </section>
  );
}
