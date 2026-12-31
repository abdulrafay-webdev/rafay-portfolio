import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50/70">
      <div className="container-centered py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-900">Abdul Rafay</span>
          <span className="text-gray-300">•</span>
          <span>Senior AI &amp; Full-Stack Engineer</span>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-neon-pink transition-colors">
            Home
          </Link>
          <Link href="/projects" className="hover:text-neon-pink transition-colors">
            Projects
          </Link>
          <Link href="/ai-personality" className="hover:text-neon-pink transition-colors">
            AI Assistant
          </Link>
        </div>
      </div>
    </footer>
  );
}
