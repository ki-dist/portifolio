export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-4 py-20 bg-white dark:bg-gray-900">
      <h3 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">Contact</h3>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        Feel free to reach out for collaboration or just a friendly hello!
      </p>
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex flex-col items-center">
          <a
            href="https://linkedin.com/in/kidist-addisie-1071b3242"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 text-white px-6 py-3 rounded-md hover:bg-gray-700 transition text-center"
          >
            LinkedIn
          </a>
          <span className="mt-2 text-gray-700 dark:text-gray-300 break-all text-sm">
            https://linkedin.com/in/kidist-addisie-1071b3242
          </span>
        </div>

        <div className="flex flex-col items-center">
          <a
            href="https://github.com/ki-dist"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 text-white px-6 py-3 rounded-md hover:bg-gray-700 transition text-center"
          >
            GitHub
          </a>
          <span className="mt-2 text-gray-700 dark:text-gray-300 break-all text-sm">
            https://github.com/ki-dist
          </span>
        </div>

        <div className="flex flex-col items-center">
          <a
            href="mailto:kidistaddisie12@gmail.com"
            className="bg-gray-800 text-white px-6 py-3 rounded-md hover:bg-gray-700 transition text-center"
          >
            Email
          </a>
          <span className="mt-2 text-gray-700 dark:text-gray-300 break-all text-sm">
            kidistaddisie12@gmail.com
          </span>
        </div>
      </div>
    </section>
  );
}
