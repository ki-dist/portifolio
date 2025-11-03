export default function Footer() {
  return (
    <footer className="bg-gray-200 dark:bg-gray-900 py-6 mt-12">
      <div className="max-w-5xl mx-auto px-4 text-center text-gray-700 dark:text-gray-300">
        <p>© {new Date().getFullYear()} Kidist Addisie. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <a href="https://linkedin.com/in/kidist-addisie-1071b3242" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600">LinkedIn</a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600">GitHub</a>
          <a href="mailto:kidistaddisie12@gmail.com" className="hover:text-indigo-600">Email</a>
        </div>
      </div>
    </footer>
  );
}
