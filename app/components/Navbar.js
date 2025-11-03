import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md fixed w-full z-10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
       <h1 className="text-xl font-bold text-gray-800 dark:text-gray-200">Kidist Addisie</h1>
        <div className="space-x-6">
          <Link href="#about" className="hover:text-indigo-500">About</Link>
          <Link href="#experience" className="hover:text-indigo-500">Experience</Link>
          <Link href="#projects" className="hover:text-indigo-500">Projects</Link>
          <Link href="#contact" className="hover:text-indigo-500">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
